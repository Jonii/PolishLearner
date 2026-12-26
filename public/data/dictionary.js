/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 9665 more common words, and tables for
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
nf|ka|ka ki ce kę ką ce ko|ki ek kom ki kami kach ki
nf|a|a i i ę ą i o|e i om e ami ach e
nn|nie|nie nia niu nie niem niu nie|nia ń niom nia niami niach nia
nm3|0|0 u owi 0 em ie ie|y ów om y ami ach y
nf|a|a y ie ę ą ie o|y 0 om y ami ach y
a|y i iejszy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
a|ki cy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nn|o|o a u o em ie o|a 0 om a ami ach a
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
a|y y
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|a|a y y ę ą y o|e 0 om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
nm1|0|0 a owi a em u u|e y om y ami ach e
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
a|y i szy
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nm1|a|a y y ę ą y o|y ów om ów ami ach y
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
a|ony eni
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
a|ły li
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nn|um|um um um um um um um|a ów om a ami ach a
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
nm3|0|0 u owi 0 em u u|e i om e ami ach e
a|i i
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
a|ty ci
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nn|e|e a u e em u e|a 0 om a ami ach a
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
nf|0|0 y y 0 ą y y|e y om e ami ach e
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
npt|y||y ów om y ami ach y
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nf|a|a i i ę ą i o|e 0/i om e ami ach e
a|sty ści
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
npt|y||y 0 om y ami ach y
nm3|0|0 u owi 0 em u u|e y om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nn|e|e a u e em u e|a y om a ami ach a
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|ta|ta ty cie tę tą cie to|ci tów tom tów tami tach ci
nm1|0|0 a owi a em u u|e ów om ów ami ach e
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący
nf|oda|oda ody odzie odę odą odzie odo|ody ód odom ody odami odach ody
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując
a|sty ści stszy
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|iwany|ujący|ując
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
nm1|0|0 a owi a em u u|e i om i ami ach e
a|ty ci tszy
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
npt|ki||ki ek kom ki kami kach ki
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
a|ły li lszy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
a|zy i
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nm3|0|0 a owi 0 em u u|e i om e ami ach e
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
a|ły li lejszy
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
a|sny śni śniejszy
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
a|sny śni
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
npt|e||e i om e ami ach e
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
a|ki cy szy
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
nf|a|a y y ę ą y o|e y om e ami ach e
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
a|y zy
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
nm1|ł|ł ła łowi ła łem le le|łowie łów łom łów łami łach łowie
nm1|y|y ego emu ego ym ym y|i ych ym ych ymi ych i
nf|nia|nia ni ni nię nią ni nio|nie ń niom nie niami niach nie
nm3|0|0 a owi 0 em u u|y ów om y ami ach y
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc|-|ono
nm2|0|0 a owi a em u u|e y om e ami ach e
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|-|ując
nm3|0|0 a owi 0/a iem u u|i ów om i ami ach i
npt|e||e 0 om e ami ach e
nf|ź|ź zi zi ź zią zi zi|zi zi ziom zi ziami ziach zi
nm3|el|el la lowi el lem lu lu|le li lom le lami lach le
nm3|0|0 a owi 0 em u u|e ów om e ami ach e
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|śnięty
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|ony
vpf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie
nm3|sł|sł słu słowi sł słem śle śle|sły słów słom sły słami słach sły
nf|ja|ja i i ję ją i jo|je i jom je jami jach je
nm3|0|0 u owi 0 em ie ie|e ów om e ami ach e
nm1|0|0 a owi a iem u u|owie ów om ów ami ach owie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący
nm3|er|er ra rowi er rem rze rze|ry rów rom ry rami rach ry
nm1|g|g ga gowi ga giem gu gu|dzy gów gom gów gami gach dzy
nf|oba|oba oby obie obę obą obie obo|oby ób obom oby obami obach oby
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|ący|ąc
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
nm3|óz|óz ozu ozowi óz ozem ozie ozie|ozy ozów ozom ozy ozami ozach ozy
vpf|yć|ędę ędziesz ędzie ędziemy ędziecie ędą|ądź ądźmy ądźcie|ył yła yło yli yły|ycie|yty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie
nm3|óg|óg ogu ogowi óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły|orzenie|orzony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|anie|any
nf|a|a ej ej ą ą ej a|e ych ym e ymi ych e
nm1|in|in ina inowi ina inem inie inie|ie ów om ów ami ach ie
nf|sia|sia si si się sią si siu|sie ś siom sie siami siach sie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc
nf|ni|ni ni ni nię nią ni ni|nie ń niom nie niami niach nie
nm3|ób|ób obu obowi ób obem obie obie|oby obów obom oby obami obach oby
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony|niący|niąc
nm2|t|t ta towi ta tem cie cie|ty tów tom ty tami tach ty
nn|o|o a u o em ze o|a 0 om a ami ach a
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
a|gi dzy
nm2|0|0 a owi a em u u|y ów om y ami ach y
nm1|ek|ek ka kowi ka kiem ku ku|ki/kowie ków kom ków kami kach ki/kowie
vipf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony|szący|sząc
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący
npt|e||e ów om e ami ach e
q|ąt|ąt;x/ęciu;v ęciu ęciu ąt;x/ęciu;v ęciu/ęcioma ęciu ąt;x/ęciu;v
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny|-|jąc
nm3|ów|ów owa owowi ów owem owie owie|owy owów owom owy owami owach owy
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|-|zony
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|-|-|owano
nm3|ót|ót otu otowi ót otem ocie ocie|oty otów otom oty otami otach oty
npt|a||a 0 om a ami ach a
nn|no|no na nu no nem nie no|na ien nom na nami nach na
nm3|0|0 u/a owi 0 em ie ie|y ów om y ami ach y
nf|oza|oza ozy ozie ozę ozą ozie ozo|ozy óz ozom ozy ozami ozach ozy
nf|wa|wa wy wie wę wą wie wo|wy ew wom wy wami wach wy
nm2|0|0 a owi a em u u|e ów om e ami ach e
q|o|o ga gu o giem gu o
nf|0|0 i i 0 ą i i|e i om e ami ach e
vpf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|-|-|ący|ąc
nm3|ół|ół ołu ołowi ół ołem ole ole|oły ołów ołom oły ołami ołach oły
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|-|ący|ąc
q|e|e ga gu e giem gu e
nn|sło|sło sła słu sło słem śle sło|sła seł słom sła słami słach sła
q|ć|ć;x/ciu;v ciu ciu ć;x/ciu;v ciu/cioma ciu ć;x/ciu;v
nn|o|o a u o em u o|a 0 om a ami ach a
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc
nm2|0|0 a owi a em u u|e i om e ami ach e
q|e|e;x/u;v u u e;x/u;v u/oma u e;x/u;v
nf|ła|ła ły le łę łą le ło|ły eł łom ły łami łach ły
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|any
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc|-|no
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|-|eciony|-|-|otł
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|-|-|ono
nm3|0|0 ia iowi 0 iem iu iu|ie i iom ie iami iach ie
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie
nn|ę|ę enia eniu ę eniem eniu ę|ona on onom ona onami onach ona
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|iwanie|-|ujący|ując
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
vpf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie
nm1|t|t ta towi ta tem cie cie|towie tów tom tów tami tach towie
nn|o|o a u o em zie o|a 0 om a ami ach a
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|-|-|no
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
nm1|er|er ra rowi ra rem rze rze|rowie rów rom rów rami rach rowie
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|-|ując|-|owano
a|i i iejszy
nf|ś|ś si si ś sią si si|sie si siom sie siami siach sie
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ki/ków kami kach ki/cy
nm3|ąd|ąd ędu ędowi ąd ędem ędzie ędzie|ędy ędów ędom ędy ędami ędach ędy
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|cący|cąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły
a|y zy zejszy
nf|ła|ła ły le łę łą le ło|ły ieł łom ły łami łach ły
nm1|ch|ch cha chowi cha chem chu chu|si chów chom chów chami chach si
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|-|ąc
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|iony
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie
vpf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony
vpf|olić|olę olisz oli olimy olicie olą|ól ólmy ólcie|olił oliła oliło olili oliły|-|olony
nf|nia|nia ni ni nię nią ni nio|nie ni/ń niom nie niami niach nie
vipf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|-|-|ący|ąc
q|ćset|ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v ciuset ciuset ćset;x/ciuset;v
nm2|0|0 a owi a em ie ie|y ów om y/ów ami ach y
nf|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm2|0|0 a owi a em zie zie|y ów om y ami ach y
a|chy si chszy
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony|-|ąc
nm1|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nf|ra|ra ry rze rę rą rze ro|ry ier rom ry rami rach ry
nf|ź|ź zi zi ź zią zi zi|zie zi ziom zie ziami ziach zie
nf|la|la li li lę lą li lo|le el/li lom le lami lach le
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący|nąc
nm2|ź|ź zia ziowi zia ziem ziu ziu|zie zi ziom zie ziami ziach zie
nf|ódź|ódź odzi odzi ódź odzią odzi odzi|odzie odzi odziom odzie odziami odziach odzie
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|-|ząc
nf|ja|ja i i ję ją i jo|je j jom je jami jach je
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
npt|a||a ów om a ami ach a
nf|ara|ara ary erze arę arą erze aro|ary ar arom ary arami arach ary
nn|nie|nie nia niu nie niem niu -|nia ń niom nia niami niach -
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
npt|i||i ów om i ami ach i
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|ięty
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony
nm3|t|t tu towi t tem cie cie|ty/ta tów tom ty/ta tami tach ty/ta
nf|ra|ra ry rze rę rą rze ro|ry er rom ry rami rach ry
nm1|0|0 a owi a em ze ze|zy/owie ów om ów ami ach zy/owie
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki/ków kami kach ki
nm1|g|g ga gowi ga giem gu gu|dzy/gowie gów gom gów gami gach dzy/gowie
nm3|0|0 a/u owi 0 em ze ze|y ów om y ami ach y
nm2|0|0 a/u owi a/0 em u u|e i om e ami ach e
nm3|0|0 a owi 0/a em u u|e ów om e ami ach e
nm3|0|0 a/u owi 0 em zie zie|y ów om y ami ach y
nm3|0|0 u owi 0 em u u|e ów/i om e ami ach e
nm2|0|0 a owi a/0 iem u u|i ów om i ami ach i
nm2|0|0 a owi a/0 em ze ze|y ów om y ami ach y
nf|0|0 y y 0 ą y y|y y om y ami ach y
nf|iew|iew wi wi iew wią wi wi|wie wi wiom wie wiami wiach wie
nm1|0|0 a owi a em ie ie|y/i ów om ów ami ach y/i
nm1|k|k ka kowi ka kiem ku ku|ki/cy ków kom ków kami kach ki/cy
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|-|-|iąc
a|y zi szy
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie
nn|ało|ało ała ału ało ałem ele ało|ała ał ałom ała ałami ałach ała
nn|asto|asto asta astu asto astem eście asto|asta ast astom asta astami astach asta
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący
nf|ota|ota oty ocie otę otą ocie oto|oty ót otom oty otami otach oty
nm1|0|0 a owi a em ie ie|ie ów om ów ami ach ie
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
nf|a|a i i ę ą i u|e 0 om e ami ach e
nf|ś|ś si si ś sią si si|si si siom si siami siach si
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|-|nący|nąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|ojący
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze/ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nn|o|o a u o em u o|a ów om a ami ach a
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|-|ując
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|-|ąc
nf|azda|azda azdy eździe azdę azdą eździe azdo|azdy azd azdom azdy azdami azdach azdy
nm1|er|er ra rowi ra rem rze rze|rzy rów rom rów rami rach rzy
nm3|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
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
nm3|at|at atu atowi at atem ecie ecie|aty atów atom aty atami atach aty
nm3|ieć|ieć cia ciowi ieć ciem ciu ciu|cie ci ciom cie ciami ciach cie
nm2|ś|ś sia siowi sia siem siu siu|sie si siom sie siami siach sie
vipf|owić|owię owisz owi owimy owicie owią|ów ówmy ówcie|owił owiła owiło owili owiły|owienie|owiony|owiący|owiąc
nm1|ec|ec ca cowi ca cem cu cu|cy ców com ców cami cach cy
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|-|-|ejący
nm3|zec|zec ca cowi zec cem cu cu|ce ców com ce cami cach ce
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|-|nący
nm3|sień|sień śnia śniowi sień śniem śniu śniu|śnie śni śniom śnie śniami śniach śnie
nm3|0|0 a owi 0 em zie zie|y ów om y ami ach y
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|-|-|ący|ąc
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcze|ńcy ńców ńcom ńców ńcami ńcach ńcy
nm3|ek|ek ka/ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nm3|em|em mu mowi em mem mie mie|my mów mom my mami mach my
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując|-|ywano
nf|nia|nia ni ni nię nią ni niu|nie ń niom nie niami niach nie
nm1|g|g ga gowi ga giem gu gu|gowie/dzy gów gom gów gami gach gowie/dzy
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
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie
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
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|-|zący|ząc|-|zono
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|-|arty
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|-|szczony
nm2|el|el la lowi la lem lu lu|le li lom le lami lach le
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vpf|ść|dnę dniesz dnie dniemy dniecie dną|dnij dnijmy dnijcie|dł dła dło dli dły|-|dziony
nm2|ół|ół oła ołowi oła ołem ole ole|oły ołów ołom oły ołami ołach oły
nf|sna|sna sny śnie snę sną śnie sno|sny sen snom sny snami snach sny
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący|ując
vpf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vpf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
a|gi dzy ższy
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
nn|smo|smo sma smu smo smem śmie smo|sma sm smom sma smami smach sma
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|a|a y zie ę ą zie o|owie ów om ów ami ach owie
nm1|0|0 a owi a em zie zie|y ów om y/ów ami ach y
nm1|oł|oł oła ołowi oła ołem ele ele|oły/ołowie ołów ołom oły/ołów ołami ołach oły/ołowie
nm1|0|0 ego emu ego m m 0|owie ch m ch mi ch owie
nm3|0|0 a/u owi 0 em u u|e y om e ami ach e
nf|ńka|ńka ńki ńce ńkę ńką ńce ńko|ńki niek ńkom ńki ńkami ńkach ńki
nm1|0|0 a owi a em ie ie|owie/i ów om ów ami ach owie/i
nf|ń|ń ni ni ń nią ni ni|ni/nie ni niom ni/nie niami niach ni/nie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący|iąc|-|iono
vipf|tać|czę czesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm3|en|en na nowi en nem nie nie|ny nów nom ny nami nach ny
nm3|ystok|ystok egostoku emustokowi ystok ymstokiem ymstoku ystoku|estoki ychstoków ymstokom estoki ymistokami ychstokach estoki
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
a|y zi =bledszy
a|ki cy =bliższy
nm1|0|0 ego emu ego m m 0|0 ch m ch mi ch 0
nm2|0|0 a/u owi a/0 iem u u|i ów om i ami ach i
nm1|zen|zen zna znowi zna znem źnie źnie|zny/źni znów znom znów znami znach zny/źni
vipf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały|olenie|-|olący
nm1|óg|óg oga ogu oga ogiem ogu oże|ogowie ogów ogom ogów ogami ogach ogowie
vipf|nąć|- - nie - - -|- - -|- - ło - -
nf|ew|ew wi wi ew wią wi wi|wi wi wiom wi wiami wiach wi
vipf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|ąc
nm3|0|0 u/a owi 0/a em ze ze|y ów om y ami ach y
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|enie|-|ący|ąc
nm1|y|y ego emu ego ym ym y|y/owie ych ym ych ymi ych y/owie
nm3|ń|ń niu niowi ń niem niu niu|nie niów niom nie niami niach nie
vipf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|-|niony|niący|niąc
vipf|tać|czę cesz cze cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|-|czący|cząc
nm1|0|0 a u a em ie ie|i/y ów om ów ami ach i/y
vipf|ić|zę isz i imy icie zą|ij ijmy ijcie|ił iła iło ili iły|zenie|zony|-|ząc
nm3|est|est tu towi est tem cie cie|ty tów tom ty tami tach ty
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali ały|-|-|ejący|ejąc
vipf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|-|-|ący|ąc
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
vipf|c|knę kniesz knie kniemy kniecie kną|knij knijmy knijcie|kł kła kło kli kły|-|-|knący
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły
a|ki cy =cieńszy
vipf|ieć|ię isz i imy icie ią|0 my cie|iał iała iało ieli iały|ienie|-|iący|iąc
nm1|a|a i i ę ą i o|e i om i ami ach e
nf|a|a 0 0 ę ą 0 u|e 0 om e ami ach e
vipf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął snęła snęło snęli snęły|śnięcie|-|-|snąc
nm2|0|0 a/u owi a/0 em zie zie|y ów om y ami ach y
nn|óż|óż zegóż/zegoż zemuż óż zymże zymże -|
nm3|0|0 u owi 0 em zie zie|a ów om a ami ach a
nn|o|o a u o em zie o|a ów om a ami ach a
nm2|ek|ek ka kowi ka/ek kiem ku ku|ki ków kom ki kami kach ki
a|y i =cwańszy
nm3|0|0 u owi 0 em u u|e i/ów om e ami ach e
vipf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|-|-|jący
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
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|-|-|-|-|ogł
vpf|osnąć|osnę ośniesz ośnie ośniemy ośniecie osną|ośnij ośnijmy ośnijcie|ósł osła osło ośli osły|ośnięcie|-|-|-|osł
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła/nęła ło/nęło nęli ły/nęły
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
nm3|0|0 a owi 0 em u u|e i/ów om e ami ach e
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
nn|zno|zno zna znu zno znem źnie zno|zna zn znom zna znami znach zna
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|odzenie|-|odzący|odząc
nm2|ąb|ąb ębia ębiowi ębia ębiem ębiu ębiu|ębie ębi ębiom ębie ębiami ębiach ębie
a|y y =gorętszy
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|szczący|szcząc
nm3|t|t ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
vipf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź/odź odźmy odźcie|odził odziła odziło odzili odziły|odzenie
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|-|-|-|iąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|-|żący|żąc|-|żono
vipf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|zienie|ziony|zący|ząc
vipf|ać|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało ali/eli ały|anie|any|ejący|ejąc
vipf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały|-|-|ący
nm3|st|st stu stowi st stem ście ście|sta stów stom sta stami stach sta
vipf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały|zdanie|-|żdżący|żdżąc
nm3|óźdź|óźdź oździa oździowi óźdź oździem oździu oździu|oździe oździ oździom oździe oździami oździach oździe
nm3|el|el lu lowi el lem lu lu|le li lom le lami lach le
nm3|t|t tu/ta towi t/ta tem cie cie|ty tów tom ty tami tach ty
nm2|0|0 a owi a/0 em u u|e ów om e ami ach e
nm1|a|a ego emu/0 ego ą 0/m o|owie ów om ów ami ach owie
q|eż|eż;x/uż;v uż uż eż;x/uż;v uż uż eż;x/uż;v
nm1|a|a y zie ę ą zie o|zi ów om ów ami ach zi
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
nm2|ec|ec ca cowi ca/ec cem cu cu|ce ców com ce cami cach ce
nm3|0|0 iu iowi 0 iem iu iu|ie i iom ie iami iach ie
nm1|y|y ego emu ego ym ym y|owie ych ym ych ymi ych owie
nm1|s|s sa sowi sa sem sie 0/sie|sowie sów som sów sami sach sowie
nm1|ziec|ziec źca źcowi źca źcem źcu źcu|źcy źców źcom źców źcami źcach źcy
nf|a|a i i ę ą i u/o|e 0 om e ami ach e
nm3|eć|eć cia ciowi eć ciem ciu ciu|cie ci ciom cie ciami ciach cie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|any|zący|ząc
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|-|cony
nm2|zeł|zeł ła łowi ła łem le le|ły łów łom ły/łów łami łach ły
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
vipf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
a|y i =kochańszy
nm3|cioł|cioł tła tłowi cioł tłem tle tle|tły tłów tłom tły tłami tłach tły
nm2|t|t ta towi ta tem cie cie|ty tów tom ty/tów tami tach ty
nf|j|j i i j ją i i|je i jom je jami jach je
nm1|ś|ś sia siowi sia siem siu siu|sie si siom si siami siach sie
vipf|tać|czę tasz cze/ta tamy tacie tają|cz tajmy czcie|tał tała tało tali tały|tanie
vipf|ać|zę zesz ze zemy zecie zą|z zmy zcie|ał ała ało ali ały|anie|-|zący|ząc
nn|owo|owo owa owu owo owem owie owo|owa ów owom owa owami owach owa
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
nm1|0|0 a owi a em u u|e y/ów om y/ów ami ach e
nf|za|za zy zie zę zą zie zo|zy ez zom zy zami zach zy
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|iący
nm1|er|er ra rowi ra rem rze rze|rowie/rzy rów rom rów rami rach rowie/rzy
nf|ja|ja i i ję ją i ju|je i jom je jami jach je
nm3|0|0 a owi 0 em u u|e y/ów om e ami ach e
nm3|ek|ek ka kowi ek/ka kiem ku ku|ki ków kom ki kami kach ki
npt|0||0 0 om 0 ami ach 0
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
nm2|ól|ól ola olowi ola olem olu olu|ole oli olom ole olami olach ole
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|-|-|szczący|szcząc
vipf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie
nn|enie|enie enia eniu enie eniem eniu enie|ona on onom ona onami onach ona
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|-|-|-|-|iono
nm3|0|0 u/a owi 0/a iem u u|i ów om i ami ach i
q|0|0 0 - 0 - - -
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|ojący|ojąc
nm3|ój|ój oju ojowi ój ojem oju oju|oje oi/ojów ojom oje ojami ojach oje
nm1|el|el ela elowi ela elem elu elu|ele ół ołom ół ółmi ołach ele
nm1|ób|ób oba obowi oba obem obie obie|oby/obi obów obom obów obami obach oby/obi
a|zły źli
vipf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął ła nęło nęli ły|-|-|nący
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany|ujący
nm3|óż|óż oża ożowi óż ożem ożu ożu|oże oży ożom oże ożami ożach oże
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc
q|a|a;t/ie;f/u;v/aj;v u u a;t/ie;f/u;v u/oma/iema;f u a;t/ie;f/u;v/aj;v
nm1|0|0 a owi a iem u u|i/owie ów om ów ami ach i/owie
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
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|-|ty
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
a|y i =rumieńszy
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
nm1|0|0 a owi a em u u|y/i ów om ów ami ach y/i
a|y i =słońszy
nm3|ój|ój oja ojowi ój ojem oju oju|oje ojów/oi ojom oje ojami ojach oje
nm1|ga|ga gi dze gę gą dze go|dzy g gom g gami gach dzy
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący
nm2|0|0 a -owi a/0 em ie ie|y ów -om y ami ach y
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły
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
nf|nia|nia ni ni nię nią ni nio|nie ni/ien niom nie niami niach nie
nm2|seł|seł sła słowi sła słem śle śle|sły słów słom sły słami słach sły
vipf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały|zenie|-|zący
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
nm1|ły|ły łego łemu łego łym łym ły|li łych łym łych łymi łych li
a|y i =umiarkowańszy
vpf|rać|iorę ierzesz ierze ierzemy ierzecie iorą|ierz ierzmy ierzcie|rał rała rało rali rały|-|rany
vpf|zieć|zę zisz zi zimy zicie zą|ź źmy źcie|ział ziała ziało zieli ziały
nm1|0|0 a owi a em ze ze|y/zy ów om y/ów ami ach y/zy
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
a|ki cy =węższy
nm2|ąż|ąż ęża ężowi ęża ężem ężu ężu|ęże ęży ężom ęże ężami ężach ęże
vpf|esprzeć|esprę esprzesz esprze esprzemy esprzecie esprą|esprzyj esprzyjmy esprzyjcie|sparł sparła sparło sparli sparły|sparcie|sparty
nf|esz|esz szy szy esz szą szy szy|szy szy szom szy szami szach szy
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
vpf|ić|ię isz i imy icie ią|0 ijmy ijcie|ił iła iło ili iły|ienie|iony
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
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły
vpf|zać|żę żesz że żemy żecie żą|ż żmy żcie|zał zała zało zali zały|zanie|zany
vpf|leźć|jdę jdziesz jdzie jdziemy jdziecie jdą|leź leźmy leźcie|lazł lazła lazło leźli lazły|lezienie|leziony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły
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
vpf|snąć|snę śniesz śnie śniemy śniecie sną|śnij śnijmy śnijcie|snął sła/snęła sło snęli snęły
vpf|oleć|olę olisz oli olimy olicie olą|ól ólmy ólcie|olał olała olało oleli olały
vpf|nąć|- - nie - - -|- - -|- - ło - -
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|ęcie
vpf|zdać|żdżę żdżesz żdże żdżemy żdżecie żdżą|żdż żdżmy żdżcie|zdał zdała zdało zdali zdały
nm2|ąc|ąc ąca ącowi ąca ącem ącu ącu|ące ęcy/ąców ącom ące ącami ącach ące
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały|tanie|tany
nn|e|e ego emu e em em e|e ych ym e ymi ych e
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła/nęła ło/nęło nęli ły/nęły|nięcie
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
vpf|eżreć|eżrę eżresz eżre eżremy eżrecie eżrą|eżryj eżryjmy eżryjcie|eżarł/żarł eżarła/żarła eżarło eżarli eżarły/żarły
vpf|giąć|egnę egniesz egnie egniemy egniecie egną|egnij egnijmy egnijcie|giął gięła gięło gięli gięły|gięcie|gięty
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły|-|-|-|-|-|odzono
vpf|olić|olę olisz oli olimy olicie olą|ol/ól olmy olcie|olił oliła oliło olili oliły|olenie
nm1|0|0 a owi a em ie ie|y/owie ów om ów ami ach y/owie
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ścij ścijmy ścijcie|ścił ściła ściło ścili ściły|szczenie
nn|ło|ło ła łu ło łem łu ło|ła eł łom ła łami łach ła
nm1|j|j ja jowi ja jem ju ju|je i jom i jami jach je
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|-|nięty
vpf|orzyć|orzę orzysz orzy orzymy orzycie orzą|órz órzmy órzcie|orzył orzyła orzyło orzyli orzyły
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|-|żony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|nął/ł nęła/ła nęło/ło nęli/li nęły/ły|nięcie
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
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
osoba 191 person
każdy 411 every, each; everyone
miejsce 68 place; seat; room (space)
cały 47 whole, all; unharmed
strona 5 side; page, website; party (to a deal)
raz 812 time (as in three times), occasion; once
dwa 574 two
wiele 265 many, much
drugi 220 second; the other
koniec 198 end
kilka 635 a few, several
część 9 part, piece; some (of)
znaleźć 439 to find; (się) to turn up, to end up =znajdować
sposób 214 way, manner, method
grupa 5 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 61 goal, purpose; target
temat 8 subject, topic, theme
historia 2 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
własny 152 own, one’s own
trzy 379 three
inform|-acja 2 information, piece of information <informować ~INTL:cja
system 4 system
tyle 265 so much, so many
ile 265 how much, how many
bóg 517 god; God
program 4 programme, schedule; computer program
należeć 136 to belong (to: do); (należy) one should
sytuacja 2 situation
projekt 8 project, plan, design; draft (of a law)
różny 0 different, various
rząd 30 government; row, line
chwila 79 moment, while
firma 5 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 9 death
partia 2 (political) party; game (of chess); batch
nadzieja 185 hope
więk|-sz|-ość 9 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
władz|-a 24 power, authority; the authorities <władać
wiek 13 age; century
działać 85 to work, to function; to act =zadziałać
czuć 218 to feel; to smell; (się) to feel (well, ill) =poczuć
istnieć 405 to exist =zaistnieć
typ 4 type, kind; guy (informal)
rada 34 advice; council, board
praw|-dz|-iwy 40 true, real, genuine <prawda #||(adjective)
brak 13 lack, shortage; there is no
siła 115 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 3 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 663 whore; as a curse: fuck! (vulgar)
prezydent 43 president; mayor (of a large city)
głos 4 voice; vote
fakt 8 fact
wzgląd 293 consideration, regard, respect
moment 8 moment
punkt 8 point, spot; item (on a list)
dziewczyna 5 girl; girlfriend
członek 75 member (of a group)
bada|-nie 3 examination, test; (plural) research <badać ~NOM:vn
stanowić 421 to be, to make up, to constitute
zespół 257 team, group; band; syndrome
walka 22 fight, struggle, battle
poziom 4 level, standard
dotyczyć 256 to concern, to be about, to apply to
wierz|-yć 172 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
środek 20 middle, centre; means, measure; agent
społeczny 0 social, public, community
klasa 5 class, year (at school); classroom
na-|zw|-a 5 name (of a thing or place) <nazwać ~NOM:zero
lista 232 list
teren 4 area, ground, terrain
rodzic 103 parent <rodzić
akcja 2 action, campaign; share (in a company)
artykuł 38 article; item, product
Europa 5 Europe
tworzyć 909 to create, to form =stworzyć
ruch 73 movement, motion; traffic; exercise <ruszać
policja 2 police
szukać 7 to look for, to search =poszukać
kultura 27 culture; good manners
s-|potka|-nie 3 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 8 internet
europej|-ski 11 European <Europa ~ADJ:ski
moż|-liw|-ość 9 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 24 border, limit
serce 68 heart
źródło 114 source; spring (of water)
okres 4 period, time; (menstrual) period
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 88 text; lyrics
minuta 19 minute
rozwój 98 development, growth <rozwijać
potrafić 784 to be able to, to know how to
forma 5 form, shape; mould
podobać 76 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
ciało 370 body
centrum 51 centre, town centre
podobny 6 similar (to: do), alike
sąd 30 court (of law); judgement, opinion
o-|chron|-a 5 protection; security (guards) <ochronić ~NOM:zero
na-|zywać 7 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
media 324 the media; utilities (gas, water)
autor 29 author
ogół 38 the whole; (w ogóle) at all; (na ogół) usually
liczyć 71 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 873 chance, opportunity
minister 287 minister (in government)
komentarz 60 comment, commentary
cena 5 price
budyn|-ek 23 building <budować ~NOM:ek
pełny 6 full; complete
twarz 72 face
obecny 0 present, current
tysiąc 911 thousand
postać 781 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 14 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 815 role, part; farmland, soil
cztery 379 four
pewny 6 sure, certain; reliable
rosyj|-ski 11 Russian <Rosja ~ADJ:ski
marzec 424 March
walcz|-yć 172 to fight, to struggle <walka #|(verb)
ameryk|-ański 11 American <Ameryka ~ADJ:ski
cieszyć 123 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 91 to be enough, to suffice <starczyć =wystarczać #done
opinia 2 opinion; reputation
materiał 38 material; cloth, fabric
tytuł 38 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
prosty 109 simple, easy; straight
po-|jawić 183 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 40 possible <móc #|(adjective)
milion 64 million
konto 134 account (at a bank or online)
po-|trzeb|-a 5 need <trzeba #(faded)
wspólny 0 common, shared, joint
rama 5 frame
stopień 273 degree; step, stair; mark, grade
Rosja 2 Russia
suma 5 sum, total, amount
nagrod|-a 107 prize, award, reward <nagrodzić
szczęście 33 happiness; luck
warunek 23 condition
społecz|-eństwo 15 society <społeczny ~SFX:stwo
styl 61 style
oba 716 both
pieniądz 748 money (usually pieniądze), currency
niem|-iec|-ki 11 German <Niemiec ~ADJ:ski
wart|-ość 9 value, worth <wart ~SFX:osc
maj 179 May
kwestia 2 question, issue, matter
studio 399 studio
bliski 512 close, near; (plural) loved ones
jasny 150 bright, light, clear
dziać 577 (się) to happen, to be going on
trwać 17 to last, to go on =potrwać
błąd 293 mistake, error
działal|-n|-ość 9 activity, work; business <działać ~SFX:osc
pozwolić 457 to allow, to let =pozwalać
dziwny 6 strange, odd, weird
sieć 9 network, net, web; chain (of shops)
racja 2 being right (mieć rację), reason; ration
chor|-oba 191 illness, disease <chory #|(noun)
piosen|-ka 1 song <pieśń ~DIM:fn
z-|jednoczyć 14 to unite, to unify <jednoczyć =jednoczyć ~ASP:pf
styczeń 869 January
bez-|piecz|-eństwo 15 safety, security <bezpieczny ~SFX:stwo
poł|-owa 93 half; middle <pół #|(noun)
od-|być 203 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 2 production, output <produkować ~INTL:cja
obraz 4 picture, painting, image
reszta 19 the rest, remainder; change (money)
święty 118 holy, sacred; saint
sezon 4 season (for sport, tourism, TV)
ofiara 325 victim; sacrifice, offering
region 4 region
świetny 6 great, excellent, brilliant
gmina 5 commune, municipality (a local district)
linia 2 line; (transport) route
klub 4 club
seria 2 series, batch
atak 13 attack; fit (of illness, rage)
numer 26 number; issue (of a magazine)
zawierać 7 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć
zależeć 984 to depend (on: od); to matter (to someone)
bud|-owa 93 construction; building site; structure <budować #|(noun)
wydarz|-enie 3 event <wydarzyć ~NOM:vn
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 6 private, personal
Francja 2 France
moc 72 power, strength
starać 85 (się) to try; to apply (for: o) =postarać
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 58 boss, head, chief
s-|tworzyć 207 to create, to make <tworzyć =tworzyć ~ASP:pf
wiedz|-a 24 knowledge <wiedzieć
zdobyć 203 to win, to gain, to get; to conquer =zdobywać
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
sukces 4 success
sens 4 sense, meaning, point
krew 416 blood
kontrola 2 check, inspection; control
szpital 141 hospital
za-|chod|-ni 55 western, west <zachód #||(adjective)
złot|-y 65 gold, golden; zloty (the currency) <złoto
jedn|-ost|-ka 1 unit; individual <jedność ~DIM:fn
Jezus 624 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 553 far, distant
średni 55 average, medium, middle; secondary (school)
pięć 261 five
bronić 215 to defend, to protect (from: przed) =obronić
bank 13 bank
o-|bron|-a 5 defence <obronić ~NOM:zero
doświadcz|-enie 3 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 85 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 8 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 6 nice, great, cool
próba 5 attempt, try; test, trial; rehearsal
pozwalać 85 to allow, to let <pozwolić =pozwolić
wykonać 32 to carry out, to perform, to make =wykonywać
jedz|-enie 3 food; eating <jeść ~NOM:vn
kontakt 8 contact; electric socket (informal)
sil|-ny 6 strong, powerful <siła ~ADJ:ny
z-|gadzać 85 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
dzisiej|-szy 138 today’s, present-day <dzisiaj #|of …
wspaniały 128 wonderful, magnificent, splendid
ogrom|-ny 6 huge, enormous <ogrom ~ADJ:ny
obszar 26 area, territory
koszt 351 cost, expense
dokument 8 document; documentary
za-|chowa|-nie 3 behaviour <zachować ~NOM:vn #for keeps|keep
brzmieć 522 to sound; to read, to go (of a text) =zabrzmieć
francu|-ski 11 French <Francuz ~ADJ:ski
ws-|chod|-ni 55 eastern, east <wschód #||(adjective)
serial 54 TV series
po-|z-|o-|sta|-ły 47 remaining, other, the rest of <pozostać #||||…-ed
światło 893 light
let|-ni 55 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 569 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 5 thesis, claim, argument
wy-|bor|-czy 21 electoral, election <wybory #||(adjective)
na-|zw|-isko 63 surname, last name <nazwa #||(noun)
armia 2 army
żołnierz 36 soldier
konkurs 4 contest, competition
święt|-o 895 holiday, feast day, celebration <święty
po-|trzeb|-ny 6 needed, necessary <potrzeba ~ADJ:ny
dupa 5 arse, ass (vulgar)
stacja 2 station
facet 43 guy, bloke
treść 9 content, contents
okol|-ica 24 area, neighbourhood, surroundings <około #around|thing
link 13 link (on the web)
zwykły 143 ordinary, usual, plain
wrażenie 3 impression, sensation
stos|-unek 23 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
para 27 pair, couple; steam
scena 5 stage; scene
dawny 6 former, old, of long ago
witać 7 to welcome, to greet =powitać
prezes 53 chairman, president (of a company)
pora 233 time (of day); (pora roku) season
kończ|-yć 71 to finish; (się) to end, run out <koniec =skończyć #|(verb)
twierdzić 465 to claim, to say, to maintain
eduk|-acja 2 education <edukować ~INTL:cja
wymagać 7 to require, to demand, to need
element 8 element, part
wyspa 5 island
finans|-owy 0 financial <finanse ~ADJ:owy
wola 2 will, wish
ws-|pierać 7 to support, to back <wesprzeć =wesprzeć ~ASP:ipf #up
włos 64 a hair; hair (in the plural)
różn|-ica 24 difference <różny #|thing
kraj|-owy 0 domestic, national <kraj ~ADJ:owy
obywatel 117 citizen
u-|czu|-cie 33 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 59 to lose; to waste <tracić =tracić ~ASP:pf
wy-|korzyst|-ywać 69 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 646 turn (in a queue or game); railway
bohater 126 hero; main character
drużyna 5 team; (scout) troop
produkt 8 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 88 height (of a person); growth, increase <wzrosnąć ~NOM:zero
kategoria 2 category
lato 666 summer
kolor 26 colour
parę 741 a couple, a few
pewn|-ość 9 certainty, confidence <pewny ~SFX:osc
metoda 34 method
po-|jawiać 17 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 838 judge; referee <sądzić #judge|one who
chłop|-ak 366 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 33 use <użyć ~NOM:vn #(faded)|use
polecać 7 to recommend; to instruct, to order <polecić =polecić
urząd 293 (government) office, authority; post
po-|przed|-ni 55 previous, former <przed #(faded)||(adjective)
zastanawiać 85 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 770 field; area
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 9 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 2 union
trafić 44 to hit (a target); to get to, to end up =trafiać
gwiazda 402 star
brak|-ować 188 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
krok 13 step, pace
premier 29 prime minister
energia 2 energy, power
kara 27 punishment, penalty, fine
płyta 19 record, disc, album; slab, panel
Ukraina 5 Ukraine
wywiad 30 interview; intelligence (service)
broń 122 weapon, arms
portal 54 website, web portal
dyrektor 29 director, manager; head (of a school)
trakt 8 (w trakcie) during; route, highway
u-|zyskać 32 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 6 normal; full-price (ticket) <norma ~INTL:alny
relacja 2 relationship; account, report
gospodar|-czy 21 economic <gospodarka #manager|(adjective)
ws-|par|-cie 33 support <wesprzeć ~NOM:vn #up
ból 360 pain, ache <boleć
sta|-ły 47 constant, permanent, regular; solid <stać #|…-ed
odpowied|-ni 290 suitable, appropriate, right <odpowiadać #|(adjective)
służ|-yć 172 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 63 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 16 participant
profil 54 profile
dzien|-nik|-arz 36 journalist <dziennik ~SFX:arz
po-|dróż 72 journey, trip, travel <droga #along
za-|praszać 7 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 5 party; event
opozycja 2 opposition
model 54 model
u-|sunąć 96 to remove, to delete <sunąć =usuwać #away
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 23 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 2 function; post, role
sądz|-ić 137 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 325 faith, belief
baza 5 base, basis
ciężki 162 heavy; hard; serious (of an illness)
za-|kończ|-yć 14 to finish, to end, to complete <kończyć =kończyć #done
los 4 fate, lot; lottery ticket
kampania 2 campaign
ściana 5 wall
Ameryka 22 America
przyczyna 5 cause, reason
dziej|-e 225 history, the past <dziać
na-|zwać 130 to call, name <zwać =nazywać #onto
po-|wietrz|-e 90 air <wiatr #(faded)
klient 43 customer, client
kandydat 43 candidate, applicant
kasa 5 till, checkout, ticket office; money
technologia 2 technology
gospodar|-ka 1 economy; management <gospodarz #manager|(activity)
wykon|-ywać 69 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 48 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 5 advertisement, advert; advertising
teoria 2 theory
auto 134 car
trasa 5 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 31 surface; area <wierzch #along||(noun)
telewizja 2 television, TV
wynikać 76 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 23 result, effect, consequence
rosnąć 816 to grow, to rise, to increase =urosnąć
wina 5 fault, guilt, blame
traktować 12 to treat =potraktować
charakter 26 character, personality; nature
tłumacz|-enie 3 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
Maja 683 a woman’s name
test 88 test
słaby 40 weak, poor
po-|czu|-cie 33 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange <organizować =organizować ~ASP:pf
zwać 1021 to call, to name
opieka 22 care; custody, guardianship
z-|ginąć 145 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 5 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 5 play, fun, game; party <zabawić ~NOM:zero
mistrz 95 master, champion
obóz 202 camp
kanał 38 channel, canal; sewer
polegać 17 to rely (on: na); to consist (in: na)
przekonać 32 to convince, to persuade; (się) to find out =przekonywać
interes 4 business, deal; interest
strefa 5 zone, area
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 107 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange =zorganizować
Londyn 4 London
komputer 50 computer
piłka 1 ball; (piłka nożna) football
medycz|-ny 0 medical <medycyna
po-|z-|o-|sta|-ć 343 to remain, to stay, to be left <zostać =pozostawać #behind
chuj 251 dick (vulgar)
robot 216 robot; (kitchen) food processor
kod 30 code
nieco 706 a little, somewhat, slightly <co
przestrzeń 122 space, expanse
osob|-isty 109 personal, private <osoba #|of …
z-|niszczyć 14 to destroy, to ruin <niszczyć =niszczyć ~ASP:pf
gówno 247 shit, crap (vulgar)
religia 2 religion
có|-ż 541 well, oh well; what (emphatic) <co #what
dolar 140 dollar
narzędzie 68 tool, instrument
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
za-|groż|-enie 3 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 244 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 137 to govern, to rule, to be in charge <rząd #|(verb)
konstytucja 2 constitution
fan 53 fan, admirer
papież 36 pope
pełn|-ić 745 to perform (a duty), to hold (an office) <pełny ~VRB:ić
obiekt 8 object; building, facility
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
chronić 215 to protect (from: przed) =ochronić
o-|siągnąć 87 to achieve, to reach, to attain <sięgnąć =osiągać #done
żart 8 joke
u-|lubi|-ony 385 favourite <lubić ~PART:ny #done
tłumacz|-yć 71 to explain; to translate <tłumacz =wytłumaczyć #|(verb)
wy-|korzyst|-ać 32 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
s-|towarzysz|-enie 3 association, society <stowarzyszyć ~NOM:vn
Chiny 83 China
mapa 5 map
po-|par|-cie 33 support, backing <poprzeć ~NOM:vn
obcy 21 foreign, strange; a stranger
dzieło 391 work (of art), creation
mózg 13 brain
instytucja 2 institution
platforma 5 platform
hasło 260 password; slogan; dictionary entry
metr 50 metre
rzeka 22 river
o-|puścić 78 to leave, to abandon; to lower; to skip <puścić =opuszczać #away
produc|-ent 43 producer, manufacturer <produkować #|one who
ksiądz 657 (Catholic) priest
s-|twierdzić 52 to state; to find, to establish <twierdzić =stwierdzać #done
bawić 506 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 3 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 8 report
o-|środek 20 centre (a place, an institution); resort <środek
szczyt 8 peak, summit, top; rush hour
sala 79 hall, large room; (hospital) ward
po-|z-|o-|stawać 344 to remain, to stay <pozostać =pozostać ~ASP:ipf
dokonać 32 to carry out, to make; to accomplish =dokonywać
dotrzeć 568 to reach, to get (to: do) =docierać
skala 79 scale, extent
licz|-ny 6 numerous <liczyć ~ADJ:ny
duch 221 spirit, ghost
Wrocław 276 Wrocław (a city in south-west Poland)
republika 22 republic
kierować 12 to direct, to send; to manage; to drive =skierować
tradycja 2 tradition
blog 514 blog
opcja 2 option
dół 257 bottom; hole; (na dole) downstairs
lud|-n|-ość 9 population <ludny ~SFX:osc
lewy 0 left; fake, dodgy (informal)
sześć 261 six
festiwal 54 festival
konferencja 2 conference
Poznań 116 Poznań (city)
taca 24 tray
wyrok 13 sentence, verdict, judgement
czyn|-ić 215 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 11 Catholic <katolik ~ADJ:ski
palec 229 finger; toe
minister|-stwo 15 ministry <minister ~SFX:stwo
od-|bywać 7 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 3 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
niebo 15 sky, heaven
po-|święc|-ić 59 to devote, to sacrifice; to consecrate <święcić =poświęcać
Paweł 744 a first name
album 4 album
w-|czes|-ny 150 early <czas ~ADJ:ny #in
marka 1 brand, make; mark (old currency)
sprawiedliw|-ość 9 justice, fairness <sprawiedliwy ~SFX:osc
spokój 98 peace, calm, quiet
mistrz|-ostwo 15 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 6 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
martwić 263 to worry; (się) to be worried =zmartwić
po-|pierać 7 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
nie-|wielki 11 small, slight <wielki ~ADJ:neg
po-|równa|-nie 3 comparison <porównać ~NOM:vn
konkret|-ny 6 specific, definite, concrete <konkret ~ADJ:ny
lot 8 flight <lecieć
o-|głos|-ić 97 to announce, to declare <głosić =ogłaszać #all around
o-|przeć 158 to lean, to base (on: na); (się) to lean (on, against); to resist <przeć =opierać #against
spółka 1 company, partnership
wieczór 934 evening
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
usta 246 mouth, lips
demokracja 2 democracy
ogień 273 fire; a light (for a cigarette)
masa 5 mass; lots, loads (of)
nienawidzić 137 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 881 wide, broad
Andrzej 103 a first name
za-|kończ|-enie 3 ending, conclusion <zakończyć ~NOM:vn
skóra 27 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 9 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 265 not much, not many, little <wiele
u-|mieścić 78 to place, to put <mieścić =umieszczać #settled|place
liga 48 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
plac 61 square (in a town); yard, site
marz|-enie 3 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 1003 to die, to pass away
u-|wierz|-yć 275 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
palić 192 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
z-|więk|-sz|-yć 14 to increase <większy =zwiększać ~VRB:ić #make
za-|chować 32 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
hotel 54 hotel
Hiszpania 2 Spain
tło 114 background
zwycię|-stwo 15 victory, win <zwyciężyć ~SFX:stwo
wizyta 19 visit; appointment
siedem 840 seven
policj|-ant 43 policeman, police officer <policja #|one who
o-|czek|-iwać 111 to expect, to await <czekać ~ASP:ipf #(faded)
seks 4 sex (sexual activity)
miara 325 measure, measurement; extent
boleć 516 to hurt, to ache =zaboleć
Żyd 479 Jew (a member of the Jewish people)
fragment 8 part, fragment; excerpt
cał|-ość 9 the whole, entirety <cały ~SFX:osc
rozwijać 7 to develop; to unroll, to unfold <rozwinąć =rozwinąć
marsz 61 march
euro 37 euro
powodz|-enie 3 success; good luck! <powodzić ~NOM:vn
weekend 30 weekend
wróg 949 enemy, foe
gaz 4 gas; accelerator (in a car)
Afryka 22 Africa
pacjent 43 patient
istot|-ny 6 essential, significant, relevant <istota ~ADJ:ny
dziedzina 5 field, area (of knowledge)
strach 73 fear, fright
pozytywny 6 positive
u-|wielbiać 236 to adore, to love <wielbić #(faded)
niesamowity 65 incredible, amazing; uncanny
moc|-ny 6 strong, powerful <moc ~ADJ:ny
hala 79 large hall, sports hall; mountain pasture
śmiesz|-ny 6 funny, ridiculous <śmiech ~ADJ:ny
parlament 8 parliament
skarb 4 treasure; (state) treasury
sejm 4 the Sejm (lower house of parliament)
transport 8 transport; shipment
stolica 24 capital (city)
lider 29 leader
statek 23 ship
typ|-owy 40 typical <typ ~ADJ:owy
kawał|-ek 20 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 63 risk
maszyna 5 machine
komunik|-acja 2 communication; public transport <komunikować ~INTL:cja
strasz|-ny 6 terrible, awful; scary <strach ~ADJ:ny
gatunek 23 species; genre; kind, sort
emocja 2 emotion; excitement (in the plural)
przedsiębior|-stwo 15 company, business, enterprise <przedsiębiorca ~SFX:stwo
funkcjon|-ować 46 to function, to work <funkcja ~VRB:ować
tweet 484 tweet
centr|-alny 0 central <centrum ~INTL:alny
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
s-|trat|-a 19 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 3 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 6 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 126 professor; secondary-school teacher
kariera 27 career
idea 2 idea, concept
protest 88 protest
współ-|czes|-ny 150 contemporary, modern, present-day <czas ~ADJ:ny #together
powtarzać 7 to repeat; to revise (for a test) <powtórzyć =powtórzyć
właściwy 40 right, proper, appropriate
nie-|podleg|-ł|-ość 9 independence (of a country) <niepodległy ~SFX:osc
natura 27 nature
sprzęt 8 equipment, gear
miejsc|-ow|-ość 9 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 54 symbol
lecz|-enie 3 treatment <leczyć ~NOM:vn
s-|potykać 7 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 5 analysis
u-|tworzyć 207 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 18 engine, motor <siła ~SFX:nik
istn|-ienie 3 existence <istnieć ~NOM:vn
bilet 8 ticket
flaga 48 flag
misja 2 mission
w-|ręcz|-yć 14 to hand over, to present <ręka =wręczać #in||(verb)
własn|-ość 9 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 150 modern <nowy ~CMP:compound #new||time
partner 29 partner
premiera 27 premiere, first night; launch, release
dobr|-o 560 good, goodness; (plural) goods <dobry
patrzyć 172 to look (at: na) =popatrzyć
reforma 5 reform
warszaw|-ski 11 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
forum 51 forum
prezent 8 present, gift
dziewczyn|-ka 1 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 2 publication <publikować ~INTL:cja
umierać 17 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 3 restriction, limit <ograniczyć ~NOM:vn
tracić 200 to lose; to waste =stracić
koszt|-ować 46 to cost; to taste, try <koszt ~VRB:ować
spojrzeć 860 to look, to glance (at: na) =spoglądać
kwiat 418 flower
prze-|rw|-a 5 break, pause, interval; gap <przerwać ~NOM:zero
biznes 4 business
za-|interesowa|-nie 3 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 246 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 2 agency <agent #|(noun)
zbrodnia 31 serious crime, atrocity
powiat 418 county, district
etap 4 stage, phase
rak 62 cancer; crayfish
świadek 75 witness
struktura 27 structure
papier 26 paper
ślub 4 wedding, marriage; vow
za-|rząd 30 board, management <zarządzać ~NOM:zero
szczegół 38 detail
biblioteka 22 library; bookcase
indywidualny 0 individual
dług|-ość 9 length <długi ~SFX:osc
kamień 116 stone, rock
obecn|-ość 9 presence, attendance <obecny ~SFX:osc
pas 64 belt; lane, strip; waist
tył 38 back, rear
klimat 8 climate; atmosphere, mood
o-|granicz|-yć 14 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
życzyć 172 to wish (someone something)
o-|siągnię|-cie 33 achievement <osiągnąć ~NOM:vn
standard 30 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
dusza 24 soul
cecha 135 feature, trait, characteristic
u-|rządz|-enie 3 device, appliance <urządzić ~NOM:vn #into shape|order
po-|twierdzić 52 to confirm <twierdzić =potwierdzać #done
administr|-acja 2 administration, management <administrować ~INTL:cja
sekunda 34 second (of time)
dum|-ny 6 proud (of: z) <duma ~ADJ:ny
gimnazjum 51 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
konflikt 8 conflict
ryba 5 fish
fundusz 84 fund, funds
japoń|-ski 11 Japanese <Japonia ~ADJ:ski
fund|-acja 2 foundation (an organisation) <fundować ~INTL:cja
galeria 2 gallery; shopping centre
za-|baw|-ny 6 funny, amusing <zabawa ~ADJ:ny
areszt|-ować 12 to arrest <areszt =zaaresztować ~VRB:ować
aplik|-acja 2 app, application; legal training <aplikować ~INTL:cja
Maria 2 a first name
chiń|-ski 11 Chinese <Chiny ~ADJ:ski
tren|-er 29 coach, trainer <trenować #|one who
ciąża 24 pregnancy
rana 5 wound, injury
towarzy|-stwo 15 company; society, association <towarzysz ~SFX:stwo
seks|-ualny 0 sexual <seks ~INTL:alny
za-|pewn|-ić 39 to assure; to provide, to ensure <pewny =zapewniać ~VRB:ić #make
liceum 51 secondary school (age 15 to 19)
twór|-ca 42 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 3 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 2 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 69 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
mięso 15 meat
całk|-owity 65 complete, total <cały #|(adjective)
komitet 8 committee
konsekwencja 2 consequence; consistency
kolej|-ka 1 queue; round (of games); small railway <kolej ~DIM:fn
edyc|-ja 2 edition, round (of an event); editing <edytować #|(noun)
stopa 867 foot; rate (of interest, unemployment)
instytut 8 institute
s-|pędzić 52 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 465 to advise; (sobie) to cope, to manage <rada =poradzić #|(verb)
uczestnicz|-yć 123 to take part, to participate (in: w) <uczestnik #|(verb)
minąć 96 to pass, go by, be over =mijać
doktor 29 doctor (medical or PhD)
wiosna 474 spring (the season)
świadom|-ość 9 awareness, consciousness <świadomy ~SFX:osc
Włoch|-y 944 Italy <Włoch
pokolenie 3 generation
katastrofa 5 disaster, catastrophe, crash
płeć 756 sex, gender
wątp|-liw|-ość 9 doubt <wątpliwy ~SFX:osc
uchodź|-ca 42 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 27 damn!; cholera
fala 79 wave
chęć 9 wish, desire, willingness <chcieć
ramię 278 shoulder, arm
społeczn|-ość 9 community <społeczny ~SFX:osc
zdarzać 106 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 2 Japan
sesja 2 session; exam period; photo shoot
zamiar 26 intention, plan <zamierzać
umiejęt|-n|-ość 9 skill, ability <umiejętny ~SFX:osc
za-|mach 73 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 16 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 2 province; the provinces
organ 4 organ (of the body); authority, body
jebać 620 to fuck (vulgar); (jebać to!) fuck it!
czoło 551 forehead; front, head (of a line)
kryzys 4 crisis
z-|godzić 1008 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 40 thick, fat
następ|-ujący 21 following <następować ~PART:acy
inicjatywa 5 initiative
perspektywa 5 prospect, outlook; perspective
lud 30 people, folk
kość 414 bone; (plural) dice
oczywisty 109 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
pierdolić 313 to fuck (vulgar); to talk crap (vulgar); (pierdolę to) I don’t give a fuck
wykona|-nie 3 performance, execution <wykonać ~NOM:vn
krzyczeć 656 to shout, scream =krzyknąć
s-|tworz|-enie 3 creature; creation <stworzyć ~NOM:vn
ekspert 43 expert
słodki 162 sweet; cute
odnaleźć 439 to find, to track down, to recover =odnajdywać
z-|musić 97 to force, to make (someone do something) <musieć =zmuszać #make
z-|głos|-ić 97 to report, to submit; (się) to come forward <głosić =zgłaszać #done
prze-|moc 72 violence, force <moc #over
prezentować 12 to present, to show =zaprezentować
po-|bliż|-e 90 vicinity; (w pobliżu) nearby <bliski #by
Adam 58 a first name
dbać 85 to take care (of: o), to care (about: o) =zadbać
wy-|miar 26 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 11 Spanish <Hiszpania ~ADJ:ski
handel 614 trade, commerce
kontekst 88 context
zero 217 zero, nil
rejon 4 area, district, region
cierpieć 536 to suffer (from: na); (nie cierpieć) to hate
zamek 338 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 63 phenomenon <zjawić #||(noun)
u-|twór 77 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 7 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 54 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 19 offer; range (of goods, services)
idiota 102 idiot
ruszyć 14 to set off, to start; to move, to touch =ruszać
o-|kreśl|-ony 45 specific, certain, definite <określić ~PART:ny
za-|sług|-iwać 989 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 1018 to disappear, to vanish <niknąć =znikać
start 8 start; take-off, launch
osiem 733 eight
dach 73 roof
zamierzać 327 to intend, to be going to
spodziewać 7 (się) to expect
film|-owy 0 film-, cinematic <film ~ADJ:owy
szkol|-enie 3 training (course) <szkolić ~NOM:vn
śmiać 889 (się) to laugh (at: z) =zaśmiać
ucho 913 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
równy 6 equal; even, level, flat
pokonać 32 to defeat, to beat, to overcome =pokonywać
wzór 77 pattern, design; model; formula
niszczyć 71 to destroy, damage, ruin =zniszczyć
budżet 8 budget
demokrat|-yczny 6 democratic <demokracja ~INTL:yczny
status 4 status
statystyka 22 statistics
kłam|-stwo 15 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 52 to visit =odwiedzać
u-|ciec 914 to run away, to escape <ciec =uciekać #away
teatr 26 theatre
aktor 29 actor
prędk|-ość 9 speed, velocity <prędki ~SFX:osc
prze-|szkadz|-ać 85 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf #||keep …ing
sto 866 a hundred
Paula 2 a woman’s name
nienawiść 9 hatred, hate <nienawidzić
temperatura 27 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 45 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|cen|-iać 7 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf #||keep …ing
bok 13 side
rośl|-ina 5 plant <rosnąć #|(noun)
wy-|obraz|-ić 119 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
dzien|-nik 18 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 141 Israel
procent 793 per cent, percentage; interest
wspóln|-ota 19 community, commonwealth <wspólny
zawrzeć 158 to conclude (a deal); to include =zawierać
wło|-ski 11 Italian <Włoch ~ADJ:ski
medal 54 medal
o-|kreśl|-enie 3 term, expression <określić ~NOM:vn
czyn|-nik 18 factor; (chemical) agent <czynny ~SFX:nik
ochota 19 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 428 to desire, to wish, to long for
planeta 19 planet
brytyj|-ski 11 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 11 Ukrainian <Ukraina ~ADJ:ski
lekki 667 light (not heavy), slight, mild
cykl 546 cycle; series
pozbawić 44 to deprive (of something) =pozbawiać
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 85 to shoot, to fire <strzelić =strzelić
kształt 8 shape, form
dziwić 581 to surprise; (się) to be surprised =zdziwić
spory 166 sizeable, considerable, fairly big
literatura 27 literature
decydować 129 to decide; (się) to make up one’s mind =zdecydować
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 3 management <zarządzać ~NOM:vn
znacz|-ny 6 considerable, substantial <znak ~ADJ:ny
jajo 262 egg; testicle (informal)
cud|-owny 6 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 64 nose
gej 103 gay man
s-|kierować 10 to direct, to refer, to send <kierować =kierować ~ASP:pf
po-|radz|-ić 384 to advise; (sobie) to cope, to manage <radzić =radzić ~ASP:pf
ślad 30 trace, track, footprint
Brytania 2 Britain (Wielka Brytania: Great Britain)
myśl|-enie 3 thinking <myśleć ~NOM:vn
krzyż 60 cross; lower back
ostry 296 sharp; hot, spicy; severe, acute
imigr|-ant 43 immigrant <imigrować #|one who
po-|siada|-nie 3 possession <posiadać ~NOM:vn
rezultat 8 result, outcome
po-|ruszać 7 to move; to raise (a subject) <poruszyć =poruszyć ~ASP:ipf #done|move
Paryż 179 Paris
kontrol|-ować 12 to check, to control <kontrola =skontrolować ~VRB:ować
bez-|po-|średni 290 direct, immediate; straightforward <pośredni ~ADJ:neg
przewodniczący 459 chairman, chairperson
rewolucja 2 revolution
dłoń 559 hand, palm
kwota 19 amount, sum (of money); quota
przy-|gotowa|-nie 3 preparation <przygotować ~NOM:vn
wstyd 30 shame, embarrassment
złoto 134 gold
wy-|jaśn|-ić 39 to explain, to clarify, to clear up <jasny =wyjaśniać ~VRB:ić #make
przedsiębiorca 42 entrepreneur, business owner
sugerować 12 to suggest, to imply =zasugerować
plecy 74 back (of the body)
szczegól|-ny 6 special, particular <szczegół ~ADJ:ny
obywatel|-ski 11 civic, civil, citizen’s <obywatel ~ADJ:ski
rocz|-n|-ica 24 anniversary <roczny #||thing
Jacek 75 a man’s name
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
po-|stanowić 182 to decide, to resolve <stanowić =postanawiać #done|decide
ciemny 6 dark; (informal) dim, ignorant
tajemn|-ica 24 secret, mystery <tajemny #|thing
głęboki 594 deep, profound
dział|-acz 36 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
u-|ciekać 85 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
szereg 13 row, series; a number (of)
udo 284 thigh
wielk|-ość 9 size, magnitude; greatness <wielki ~SFX:osc
humor 26 mood; humour (poczucie humoru: sense of humour)
norma 5 norm, standard
port 8 port, harbour
przekona|-nie 3 conviction, belief <przekonać ~NOM:vn
fotografia 2 photograph, photography
dziesięć 261 ten
korzyść 9 benefit, advantage
po-|zdraw|-iać 89 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf #||keep …ing
Moskwa 5 Moscow
mur 26 wall (of brick or stone)
news 248 news item, piece of news
trybunał 38 tribunal, court
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 9 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
pusty 109 empty, hollow
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 61 tournament
ząb 995 tooth
ekipa 5 team, crew
wy-|wołać 32 to cause, to trigger; to call out <wołać =wywoływać #out
wy-|buch 73 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
taniec 198 dance, dancing
populacja 2 population
za-|pewn|-iać 7 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf #||keep …ing
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
most 88 bridge
ekran 4 screen
przód 805 front
zdarz|-enie 3 incident, occurrence <zdarzyć ~NOM:vn
jezioro 217 lake
wy-|zwa|-nie 3 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 21 air, flight, aviation <lotnik
akta 246 files, records
Ela 393 a woman’s name <Elżbieta
prze-|trwać 100 to survive, to last, to endure <trwać #through
olimpij|-ski 11 Olympic <olimpiada ~ADJ:ski
deszcz 84 rain
set|-ka 1 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 3 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 9 story, tale <opowiedzieć
sygnał 38 signal; tone (on the phone)
prąd 30 electricity, current; trend
Michał 168 a first name
Azja 2 Asia
po-|byt 8 stay, visit <pobyć ~NOM:zero
dno 382 bottom (of the sea, a glass)
zwolennik 16 supporter, follower, advocate
nie-|zły 711 not bad, pretty good <zły ~ADJ:neg
kredyt 8 loan, credit
Łódź 320 Łódź (city)
łódź 320 boat
kocha|-nie 3 darling, love <kochać ~NOM:vn
śmieć 891 piece of rubbish; scum (a person)
mylić 192 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 3 search <poszukiwać ~NOM:vn
obraz|-ek 20 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 6 necessary, essential
o-|głosz|-enie 3 announcement, advertisement <ogłosić ~NOM:vn
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
po-|twierdzać 7 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 72 guard, watch; (fire) brigade
wy-|brzeż|-e 90 coast, seaside, shore <brzeg #out
atmosfera 27 atmosphere
postępowa|-nie 3 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 61 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 176 Katowice (a city)
zdoln|-ość 9 ability, capacity, talent <zdolny ~SFX:osc
scenariusz 60 script, screenplay; scenario <scena
informować 12 to inform =poinformować
mail 357 email
kręcić 200 to turn, spin; to shoot (a film); (się) to spin, go round =zakręcić
za-|prosić 97 to invite <prosić =zapraszać #to a place
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 9 circumstance <okoliczny ~SFX:osc #around
rozwinąć 96 to develop; to unroll, to unfold =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
blok 13 block; block of flats; pad (of paper)
za-|stosowa|-nie 3 application, use <zastosować ~NOM:vn
istota 19 essence; being, creature
pilot 43 pilot; tour guide
groz|-ić 607 to threaten <groza =zagrozić #|(verb)
drobny 6 small, fine; minor
prze-|bywać 17 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 3 trust <zaufać ~NOM:vn
u-|sta|-l|-ić 49 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
pal|-iwo 15 fuel <palić #burn|(noun)
Robert 283 a first name
gorący 602 hot; ardent, heartfelt
po-|pełn|-ić 39 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 2 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 43 agent; spy, secret agent
obawiać 327 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
zł|-o 1012 evil, wrong, harm <zły
skok 13 jump, leap; heist <skoczyć
argument 8 argument, reason (for or against)
współ-|prac|-ować 129 to cooperate, to work together <pracować #together
środk|-owy 0 middle, central <środek ~ADJ:owy
wizja 2 vision
kojarzyć 71 to associate; to know, to recognise =skojarzyć
od-|zyskać 32 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 932 wind
życz|-enie 3 wish <życzyć ~NOM:vn
towar 26 goods, product, commodity
u-|moż|-liw|-iać 17 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
martwy 0 dead, lifeless
piłk|-arz 36 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
realiz|-acja 2 carrying out, implementation, execution <realizować ~INTL:cja
kadra 27 staff, personnel; national team
kilkanaście 390 a dozen or so (11 to 19) <kilka
konstruk|-cja 2 construction, structure <konstruować ~INTL:cja
Janusz 103 a man’s name
koleś 647 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 61 palace
wideo 37 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 9 (w szczególności) in particular <szczególny ~SFX:osc
tłum 4 crowd
kapitan 58 captain
oficer 126 officer (military, police)
spokoj|-ny 6 calm, quiet, peaceful <spokój ~ADJ:ny
towarzysz|-yć 123 to accompany, to go with <towarzysz #|(verb)
wyraz 4 word; expression <wyrazić
morder|-stwo 15 murder <morderca ~SFX:stwo
o-|broń|-ca 42 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 1 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 5 the press; (printing) press
skupić 44 to gather, to focus; (się) to concentrate =skupiać
Indie 154 India
poraż|-ka 1 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 1 T-shirt, sports shirt <koszula ~DIM:fn
ratować 12 to save, to rescue =uratować
stop 4 stop, halt; alloy (of metals)
Tomasz 95 a first name
Australia 2 Australia
ścieżka 1 path, track
z-|woln|-ić 39 to slow down; to sack; to release, to free <wolny =zwalniać ~VRB:ić #make|free; slow
s-|pełn|-ić 39 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
s-|pędzać 7 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 927 coal; carbon
za-|skoczyć 14 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
popul|-arn|-ość 9 popularity <popularny ~SFX:osc
cud 542 miracle, wonder
przy-|być 443 to arrive, to come; to increase <być =przybywać #arriving
Meksyk 13 Mexico; Mexico City
wyrażać 7 to express <wyrazić =wyrazić
wizerunek 23 image, likeness
Krzysztof 58 a first name
matematyka 22 mathematics, maths
późny 6 late
u-|do-|wod|-n|-ić 39 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 3 agreement <porozumieć ~NOM:vn
odległ|-ość 9 distance <odległy ~SFX:osc
o-|pierać 7 to lean, to base (on: na); (się) to lean (on, against); to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 3 expectation <oczekiwać ~NOM:vn
zdarzyć 110 (się) to happen, to occur =zdarzać
kilometr 50 kilometre <metr
wątpić 263 to doubt, to have doubts (about: w) =zwątpić
Wisła 940 the Vistula (a river)
sektor 50 sector
mieszać 7 to mix, stir; (się) to meddle (in: do) =wymieszać
terytorium 51 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 3 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 3 statement <oświadczyć ~NOM:vn
tablica 24 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
świadcz|-yć 71 to testify; to be a sign (of: o); to provide <świadek #|(verb)
strategia 2 strategy
roz-|miar 26 size, dimension, extent <miara #(faded)
wy-|cofać 32 to withdraw, to pull out <cofać =wycofywać #out
wy-|bor|-ca 42 voter <wybory ~SFX:agent
po-|jedyn|-czy 21 single, individual; singular <jeden #one by one||(adjective)
różn|-ić 307 to make different; (się) to differ (from: od) <różny ~VRB:ić
s-|pełn|-iać 7 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf #||keep …ing
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 29 public prosecutor
po-|wieść 9 novel <powiedzieć
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
księżyc 179 moon
śląsk|-i 11 Silesian <Śląsk
bram|-ka 1 goal (in sport); small gate <brama ~DIM:fn
s-|palić 49 to burn, to burn down <palić =spalać #down|burn
po-|wiedz|-enie 3 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
żydow|-ski 11 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 23 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 826 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 42 winner, victor <zwyciężyć ~SFX:agent
generał 168 general (an army officer)
tor 26 track, lane; path, course
ode-|jś|-cie 33 departure <odejść ~NOM:vn
wy-|pełn|-ić 39 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 8 poster
tryb 4 mode, way, procedure; mood (in grammar)
finał 38 final (in sport); finale, ending
Węgr|-y 929 Hungary <Węgier
po-|praw|-a 5 improvement <poprawić ~NOM:zero
cisz|-a 24 silence, quiet <cichy
twardy 368 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 2 England
akt|-ywn|-ość 9 activity, being active <aktywny ~SFX:osc
budzić 137 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 6 effective <skutek ~ADJ:ny
Grecja 2 Greece
reprezent|-acja 2 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
bajka 1 fairy tale, fable; (children’s) cartoon
aparat 8 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 8 talent, gift
puchar 26 cup (a trophy), goblet
Śląsk 18 Silesia
tragedia 2 tragedy
kłamać 387 to lie, tell lies =skłamać
organiz|-ator 29 organiser <organizować #|one who
narzekać 85 to complain (about: na), moan
tom 4 volume (a book in a set)
Julia 2 a first name
bomba 5 bomb
Rosj|-anin 151 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 285 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 58 a man’s name
śledz|-two 15 investigation, inquiry <śledzić ~SFX:stwo
kolano 15 knee
uderzyć 14 to hit, to strike =uderzać
do-|wol|-ny 6 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
komputer|-owy 0 computer- <komputer ~ADJ:owy
sekcja 2 section, department; post-mortem
Lech 95 a man’s name
kodeks 4 code (of laws or rules)
reguła 115 rule, principle
Szwecja 2 Sweden
mata 19 mat
wybaczyć 14 to forgive, to excuse =wybaczać
procedura 27 procedure
śledz|-ić 137 to follow, to track, to spy on <ślad #|(verb)
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 15 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 291 Belarus
o-|płat|-a 19 fee, charge <opłacić ~NOM:zero
u-|śmiech 73 smile <uśmiechnąć ~NOM:zero
zyskać 32 to gain, to win; to profit =zyskiwać
Berlin 64 Berlin
o-|pór 77 resistance, opposition <oprzeć ~NOM:zero
podlegać 17 to be subject to, to come under
ob-|sług|-a 48 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 691 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 3 understanding <zrozumieć ~NOM:vn
przywódca 42 leader
zima 5 winter
z-|niszcz|-enie 3 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 3 exercise <ćwiczyć ~NOM:vn
żółty 118 yellow
zależ|-n|-ość 9 dependence, relationship <zależny ~SFX:osc
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 19 debate
skrzydło 114 wing
zasób 214 resource, stock, supply
pacz|-ka 1 packet; parcel; group of friends <paka ~DIM:fn
o-|granicz|-ać 7 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf #||keep …ing
lew|-o 15 left (w lewo: to the left) <lewy
sięgać 85 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 643 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 15 opposite, contrast <przeciwny ~SFX:stwo
medycyna 5 medicine (the science)
za-|rejestr|-ować 10 to register, to record <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 15 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 64 Szczecin (a port city)
przy-|gotow|-ywać 69 to prepare, to get ready <przygotować =przygotować ~ASP:ipf
po-|w-|sta|-ły 47 that has arisen, formed, resulting <powstać #|||…-ed
motyw 4 motive; motif, theme
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
muzułmanin 210 Muslim
rasa 5 race (of people); breed
wada 34 fault, defect, drawback
ruszać 7 to set off, to start; to move, to touch <ruszyć =ruszyć
na-|ucza|-nie 3 teaching <nauczać ~NOM:vn
uniknąć 471 to avoid, to escape =unikać
sam|-o-|bój|-stwo 15 suicide <samobójca ~SFX:stwo
głup|-ota 19 stupidity, foolishness <głupi
moda 107 fashion
wnętrze 68 interior, inside
izba 5 chamber, house (of parliament); room
wier|-ny 6 faithful, loyal <wiara ~ADJ:ny
ostatecz|-ny 6 final, ultimate <ostatek ~ADJ:ny #the last
obaw|-a 5 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 225 finance, finances
z-|bliż|-ać 17 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf #||keep …ing
realny 6 real, actual; realistic, feasible
spodnie 176 trousers
pieprz|-yć 71 to screw; to talk rubbish (both vulgar); to pepper <pieprz #|(verb)
widz 95 viewer, spectator <widzieć
mucha 135 fly (an insect); bow tie
dostarczać 7 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 146 to catch, to grab <łapać =łapać ~ASP:pf
s-|podobać 120 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 27 pension, retirement <emeryt #|-ure
podziać 766 to mislay; (się) to get to, to vanish =podziewać
infra-|struktur|-a 27 infrastructure <struktura #below
fałsz|-ywy 40 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate <komplikować =komplikować ~ASP:pf
piękn|-o 15 beauty <piękny
wydarzyć 110 (się) to happen, to occur =wydarzać
prze-|krocz|-yć 14 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
redak|-tor 29 editor, journalist <redagować #|one who
aborcja 2 abortion
aspekt 8 aspect
książę 658 prince, duke
Brazylia 2 Brazil
show 404 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
grafika 22 graphics, graphic art; print
wyrazić 119 to express =wyrażać
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 8 fine, (parking) ticket; seat in parliament
trening 13 training, practice, workout <trenować
akt 351 act; (birth) certificate; nude (in art)
cień 116 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 214 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 6 artificial, fake, false <sztuka ~ADJ:ny
po-|szuk|-iwać 111 to search for, to seek <poszukać ~ASP:ipf
do-|czekać 100 to live to see; (się) to wait and finally get <czekać #as far as
Holandia 2 the Netherlands, Holland
za-|trud|-n|-ić 39 to employ, to hire, to take on <trudnić =zatrudniać #done
dostarczyć 14 to deliver, to supply, to provide =dostarczać
u-|trat|-a 19 loss <utracić ~NOM:zero
powyż|-szy 138 the above, given above <powyżej #|of …
gen 4 gene
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 1 bathroom <łaźnia ~DIM:fn
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
kłopot 8 trouble, problem
słyn|-ny 6 famous, renowned <słynąć ~ADJ:ny
placówka 1 institution, facility; (diplomatic) post
info 37 info <informacja
Grzegorz 95 a man’s name
kontrakt 8 contract
Lublin 64 Lublin (a city in eastern Poland)
wiersz 60 poem, verse; line (of text)
pizza 24 pizza
Korea 2 Korea
publikować 12 to publish =opublikować
filozofia 2 philosophy
po-|roz-|mawi|-ać 100 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 8 ground, land, soil
Turcja 2 Turkey
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 27 letter (of the alphabet)
nie-|zwykły 47 unusual, extraordinary <zwykły ~ADJ:neg
nóż 714 knife
kryt|-yk 16 critic, reviewer <krytyka
kula 79 ball (sphere); bullet; crutch
dziki 579 wild, savage
kieszeń 122 pocket
szlak 13 trail, route
butelka 1 bottle
szczery 876 sincere, honest, frank
znacz|-ący 21 significant, meaningful <znaczyć ~PART:acy #mean
wy-|tłumacz|-yć 14 to explain, to account for <tłumaczyć =tłumaczyć ~ASP:pf
trend 30 trend
strój 98 outfit, dress, costume
jesień 122 autumn
bzdura 27 nonsense, rubbish
anioł 500 angel
branża 24 industry, line of business
burza 24 storm, thunderstorm
faza 5 phase, stage
ciepł|-o 114 warmth, heat <ciepły
czyn 4 act, deed, action
dama 5 lady; queen (in cards)
baba 5 (often rude) woman, old woman
litera|-cki 11 literary <literat ~ADJ:ski
biskup 53 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 699 (się) to pray =pomodlić
żal 61 regret, sorrow; grudge
uroczyst|-ość 9 ceremony, celebration <uroczysty ~SFX:osc
Marcin 58 a first name
s-|krót 8 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 5 gate, gateway
pan|-n|-a 199 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 19 mark, score; (diplomatic) note
potęż|-ny 6 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 7 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
koło 413 wheel; circle
księżnicz|-ka 1 princess <książę ~SFX:fem
arab|-ski 11 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
ob-|rażać 7 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 129 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 47 constant, continuous <ciągnąć #|…-ed
Syria 2 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 2 collection
cytat 8 quotation, quote <cytować
po-|żar 26 fire, blaze <żar #all over
o-|tocz|-enie 3 surroundings <otoczyć ~NOM:vn
kupa 5 heap, pile; poo
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 23 effort, exertion <wysilić ~NOM:ek
po-|sił|-ek 23 meal <posilić ~NOM:ek
barwa 5 colour, shade; tone (of a voice)
ciasto 371 cake; dough, pastry
pasażer 126 passenger
prezyden|-cki 11 presidential <prezydent ~ADJ:ski
duma 5 pride
konieczn|-ość 9 necessity, need <konieczny ~SFX:osc
wirus 148 virus
gospodar|-stwo 15 farm; household <gospodarz ~SFX:stwo
królew|-ski 11 royal, king’s <król ~ADJ:ski
nastrój 98 mood, atmosphere <nastroić
autor|-ka 1 author (a woman) <autor ~SFX:fem
departament 8 department (of a ministry)
odwiedzać 7 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 73 laughter, laugh <śmiać
przygoda 107 adventure
kąt 149 corner; angle
propaganda 34 propaganda
szok 13 shock
legenda 34 legend; key (to a map)
tempo 15 pace, speed, tempo
gorąc|-o 399 heat; hot (of weather), warmly <gorący
laska 1 walking stick, cane; babe (slang)
wy-|stąp|-ienie 3 speech, appearance <wystąpić ~NOM:vn
wy-|kształc|-enie 3 education (what one has) <wykształcić ~NOM:vn
badać 7 to study, to research; to examine =zbadać
islam 4 Islam
Kanada 34 Canada
gwałt 8 rape; violence
autor|-stwo 15 authorship <autor ~SFX:stwo
z-|rezygnować 10 to give up, to resign (from: z) <rezygnować =rezygnować ~ASP:pf
o-|program|-owanie 3 software <program #put on|(computer) program
prze-|mysł|-owy 0 industrial <przemysł ~ADJ:owy
s-|twierdz|-enie 3 statement, assertion <stwierdzić ~NOM:vn
maska 1 mask; bonnet (of a car)
wy-|obraż|-ać 7 to imagine (with: sobie); to depict <wyobrazić =wyobrazić ~ASP:ipf #||keep …ing
wy-|jaśn|-iać 7 to explain, to clarify, to clear up <wyjaśnić =wyjaśnić ~ASP:ipf #||keep …ing
mają|-tek 23 property, estate, fortune <mieć ~NOM:ek
chłop 527 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 56 small town <miasto ~DIM:fn
wieża 24 tower; rook (in chess)
za-|mieszkać 32 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 3 employment <zatrudnić ~NOM:vn
szary 166 grey; drab, ordinary
za-|chęc|-ać 7 to encourage <zachęcić =zachęcić ~ASP:ipf #||keep …ing
dziewięć 261 nine
pokład 30 deck; (na pokładzie) on board; (coal) seam
pozwol|-enie 3 permission, permit <pozwolić ~NOM:vn
trafiać 17 to hit (a target); to get to, to end up <trafić =trafić
świeży 894 fresh, recent
na-|pię|-cie 33 tension; voltage <napiąć ~NOM:vn #|stretch
godny 6 worthy, dignified
defini|-cja 2 definition <definiować ~INTL:cja
ciśn|-ienie 3 pressure, blood pressure <cisnąć ~NOM:vn
okropny 6 terrible, awful, horrible
u-|ciecz|-ka 1 escape, flight <uciec ~NOM:ek
ekonomia 2 economics
u-|jawn|-ić 39 to reveal, to disclose <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 36 officer (of the police or a similar service) <funkcja
grzech 73 sin
Stanisław 58 a first name
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 6 exact, precise; thorough
koncepcja 2 concept, idea, plan
za-|groz|-ić 119 to threaten, to endanger <grozić =zagrażać
unikać 7 to avoid <uniknąć =uniknąć
do-|rosnąć 566 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 11 Christian <chrześcijanin ~ADJ:ski
turysta 41 tourist
dwór 77 manor house; court; (na dworze) outside
zastanowić 991 to make (someone) think; (się) to think over =zastanawiać
kompleks 4 complex
nie-|spodzi|-anka 1 surprise <spodziewać ~NOM:ek #not
załoga 230 crew, staff, workforce
ton 4 tone, note
po-|zbyć 788 (się) to get rid of <zbyć =pozbywać #done
Józef 58 a first name
prokurat|-ura 27 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 154 congratulations <gratulować
rzecznik 16 spokesperson; ombudsman, advocate
podłoga 230 floor
klatka 1 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
emi|-sja 2 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 2 coalition
marzyć 123 to dream (of: o), daydream
złodziej 1013 thief
bateria 2 battery; mixer tap
front 8 front, front line
wzrok 13 eyesight, sight; gaze
u-|czyn|-ić 94 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 488 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
wy-|jaśn|-ienie 3 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 15 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
u-|ruch|-om|-ić 44 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 23 thread, plot, strand
toczyć 71 to roll; to wage (war); (się) to go on =potoczyć
róg 205 corner; horn
krąg 415 circle, ring
temat|-yka 22 subject matter, themes <temat ~INTL:yka
terapia 2 therapy, treatment
miliard 427 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 151 a Christian
podejrz|-any 0 suspicious, suspect <podejrzewać ~PART:ny
rekord 30 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 3 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 56 egg <jajo ~DIM:fn
piętro 160 floor, storey
depresja 2 depression
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
grec|-ki 11 Greek <Grecja ~ADJ:ski
Franciszek 75 a man’s name
trudn|-ość 9 difficulty <trudny ~SFX:osc
telewiz|-or 50 television set, TV <telewizja #|thing that
kradz|-ież 72 theft, stealing <kraść #|(noun)
honor 26 honour
autor|-ski 11 author’s, copyright; original <autor ~ADJ:ski
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 394 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
do-|wód|-ca 42 commander <dowodzić ~SFX:agent
ufać 85 to trust =zaufać
lokaliz|-acja 2 location, site; locating <lokalizować ~INTL:cja
msza 164 mass (in church)
metal 54 metal; heavy-metal fan (slang)
nadzór 77 supervision, oversight
przeć 796 to push, to press (for: do)
za-|pach 73 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
prezent|-acja 2 presentation <prezentować ~INTL:cja
charakteryst|-yczny 6 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 27 final secondary-school exam
o-|garnąć 87 to overcome, to seize; to grasp, to sort out <garnąć =ogarniać #all around|gather
od-|nies|-ienie 3 reference <odnieść ~NOM:vn
kibic 103 fan, supporter (of a team)
gabinet 8 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 9 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 636 several dozen (20 to 99) <kilka
trzeć 389 to rub, to grate =zetrzeć
chemia 2 chemistry; chemicals; (informal) chemo
ocean 4 ocean
targ 13 market; (in the plural) trade fair
o-|kreślić 49 to define, to describe, to determine <kreślić =określać #around
kongres 4 congress, convention
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 27 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 31 power station, power plant <elektryczny ~SFX:place
wyposażyć 14 to equip, to fit out (with: w) =wyposażać
bar 26 bar, snack bar
kapitał 38 capital (money)
dol|-ina 5 valley <dół #|(noun)
szkoda 107 a pity, a shame (szkoda, że …); harm, damage
adwokat 43 lawyer, barrister
rzeczyw|-isty 109 real, actual <rzecz #|(adjective)
inteligent|-ny 6 intelligent, clever <inteligencja ~ADJ:ny
runda 34 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 115 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 1 dress <suknia ~DIM:fn
dekada 34 decade
regul|-acja 2 regulation, adjustment <regulować ~INTL:cja
Jerzy 623 a first name
rejestr 26 register, record
komplet|-ny 6 complete, total <komplet ~ADJ:ny
obiet|-nica 24 promise <obiecać #|thing
ws-|kaź|-nik 18 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 680 tear, teardrop
po-|mieszcz|-enie 3 room, space <pomieścić ~NOM:vn
cmentarz 60 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 2 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
dziedzic|-two 15 heritage, legacy, inheritance <dziedzic ~SFX:stwo
płac|-a 24 pay, wages, salary <płacić
substancja 2 substance
u-|bez-|piecz|-enie 3 insurance <ubezpieczyć ~NOM:vn
skupiać 85 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 69 to carry out, to make; to accomplish <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
plik 13 (computer) file; bundle, wad
u-|suwać 7 to remove, to delete <usunąć =usunąć ~ASP:ipf
rejestr|-acja 2 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 3 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 3 assurance <zapewnić ~NOM:vn
u-|woln|-ić 39 to free, to release <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 29 (film, theatre) director
sekretarz 36 secretary (of an organisation, of state)
dialog 13 dialogue
dług 13 debt
przestrzegać 7 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 39 to make available, to share <dostępny =udostępniać ~VRB:ić #make
powtórzyć 14 to repeat; to revise (for a test) =powtarzać
prze-|kracz|-ać 7 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf #||keep …ing
wy-|bit|-ny 6 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 2 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 4 Rome
piekło 335 hell
malować 12 to paint; (się) to put on make-up =namalować
willa 79 villa, detached house
z-|więk|-sz|-ać 7 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
mila 79 mile
warstwa 5 layer; (social) class
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 2 licence
spojrz|-enie 3 look, glance <spojrzeć ~NOM:vn
parafia 2 parish
pas|-ek 20 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 575 twenty
morder|-ca 42 murderer, killer <mordować ~SFX:agent
urocz|-y 21 charming, lovely <urok
suchy 312 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 400 to congratulate =pogratulować
świadomy 0 aware, conscious; deliberate
o-|drob|-ina 5 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
z-|god|-ny 6 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 170 pig; swine (a person)
po-|łoż|-enie 3 location, position <położyć ~NOM:vn
kół|-ko 56 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
reagować 46 to react, to respond (to: na) =zareagować
Mateusz 103 a first name
Egipt 8 Egypt
brzuch 171 stomach, belly
zapas 4 supply, stock, reserve
walić 192 to bang, to hit; (się) to collapse =walnąć
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
cen|-ny 6 valuable, precious <cena ~ADJ:ny
język|-owy 0 language-, linguistic <język ~ADJ:owy
technikum 51 technical secondary school
eksperyment 8 experiment
ulec 450 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
o-|cen|-ić 94 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 44 to arrange, to deal with, to sort out <łatwy =załatwiać ~VRB:ić #make
tył|-ek 20 bottom, bum <tył ~DIM:m
czyn|-n|-ość 9 activity, action, task <czynny ~SFX:osc
lada 34 counter (in a shop)
interpret|-acja 2 interpretation <interpretować ~INTL:cja
katolik 16 Catholic (a person)
zdolny 6 able, gifted; capable (of: do)
uderz|-enie 3 blow, hit, stroke <uderzyć ~NOM:vn
mem 4 meme
zdoby|-wać 7 to win, to gain, to get; to conquer <zdobyć =zdobyć ~ASP:ipf #|keep …ing
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
dramat 8 drama; tragedy
z-|woln|-ienie 3 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 15 bravo, well done; applause
wuj|-ek 75 uncle <wuj #|little, fondly
głód 70 hunger, famine
zawart|-ość 9 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 836 senator <senat #|one who
łeb 678 head (of an animal); nut, head (informal)
twór|-cz|-ość 9 creative work, output <twórczy ~SFX:osc
krzywda 34 harm, wrong, injustice
mniej|-sz|-ość 9 minority <mniejszy ~SFX:osc
prze-|rwać 130 to interrupt, to break off, to stop <rwać =przerywać #through
spór 77 dispute, argument <spierać
dwój|-ka 1 two, number two; pair <dwa #|thing
węgier|-ski 11 Hungarian <Węgier ~ADJ:ski
autostrada 34 motorway
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
frank 62 franc
godn|-ość 9 dignity; surname (formal) <godny ~SFX:osc
przyjaźń 122 friendship
od-|wołać 32 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
plot|-ka 1 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 916 beloved, favourite <kochać ~PART:ny #done
s-|pytać 32 to ask <pytać =pytać #done
potencjał 38 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 3 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 100 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 9 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
samot|-ny 6 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
strzał 38 shot <strzelić
ignorować 12 to ignore =zignorować
tęsknić 307 to miss, to long (for: za) =zatęsknić
zegar|-ek 20 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 14 to lower, reduce <niski =obniżać ~VRB:ić #make|low
singiel 842 single person; single (record)
lis 309 fox; sly person
z-|głasz|-ać 7 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf #||keep …ing
słychać 28 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 21 children’s, child’s; childlike <dziecko
róża 24 rose
wilk 62 wolf
senat 8 senate, upper house of parliament
do-|cen|-iać 7 to appreciate, to value <docenić =docenić ~ASP:ipf #||keep …ing
drewno 247 wood, timber
stres 4 stress
za-|burz|-enie 3 disorder <zaburzyć ~NOM:vn
mazowie|-cki 11 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 52 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 5 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 11 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 3 conscience
po-|starać 454 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 3 equipment <wyposażyć ~NOM:vn
cal 141 inch
remont 8 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 21 feminine, female, women’s <kobieta
kwalifik|-acja 2 qualification <kwalifikować ~INTL:cja
poeta 102 poet
dystans 186 distance; detachment, reserve
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 3 birth <urodzić ~NOM:vn
obiecać 271 to promise =obiecywać
Wojciech 95 a first name
oblicze 718 face (literary); (w obliczu) in the face of
z-|dążyć 998 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 17 to beg, to implore
do-|jś|-cie 33 access, approach <dojść ~NOM:vn
u-|kry|-cie 33 hiding, concealment <ukryć ~NOM:vn
okręt 8 ship, warship
banda 34 gang, bunch
Mikołaj 410 a man’s name; Santa Claus
federacja 2 federation
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 27 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Francuz 53 Frenchman <Francja
korzeń 116 root
po-|z-|o-|staw|-ić 44 to leave, to leave behind <zostawić =pozostawiać #behind
Czechy 83 the Czech Republic, Czechia; Bohemia
moralny 6 moral
lokal 54 premises; bar, restaurant
oper|-ator 29 operator (of a machine, a camera, a network) <operować #|one who
za-|rządz|-ać 7 to manage, to run; to order <zarządzić ~ASP:ipf #||keep …ing
postrzegać 7 to perceive, to see (as: jako) <postrzec =postrzec
terror|-ysta 41 terrorist <terror ~INTL:ista
u-|grup|-owanie 3 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 2 review (of a book, a film)
pasja 2 passion
u-|ży|-tek 23 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 3 requirement <wymagać ~NOM:vn
domagać 85 (się) to demand, to insist on
grono 15 group, circle (of people); bunch of grapes
zwyczaj 61 habit, custom
sam|-o-|dziel|-ny 6 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 977 to run out, to be missing <braknąć =brakować
dar 26 gift; talent
przy-|czyn|-ić 204 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 900 bag
Gdynia 31 Gdynia (a port city)
obydwa 719 both <dwa
do-|tykać 7 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 3 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 192 to praise; (się) to boast, to show off =pochwalić
korporacja 2 corporation, large company
kolor|-owy 40 colourful, coloured <kolor ~ADJ:owy
echo 262 echo
taśma 5 tape, band; (conveyor) belt
prze-|wid|-ywać 69 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
bad|-awczy 21 research (as in team); searching (look) <badać #|(adjective)
format 8 format, size
epoka 22 epoch, era, age
róż|-owy 40 pink <róża ~ADJ:owy
prze-|szkod|-a 107 obstacle, hindrance <przeszkodzić ~NOM:zero
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
kosmos 4 outer space, cosmos
akademi|-cki 11 academic, university <akademia ~ADJ:ski
przeciętny 6 average, ordinary, mediocre
fabuła 115 plot, story (of a film or book)
referendum 51 referendum
inspir|-acja 2 inspiration <inspirować ~INTL:cja
Bydgoszcz 363 Bydgoszcz (a city in Poland)
magia 2 magic
wy-|woł|-ywać 69 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 7 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 454 to manage (to do something)
serwer 50 server (computer)
toler|-ancja 2 tolerance <tolerować ~INTL:cja
Białystok 509 Białystok (a city in eastern Poland)
biblia 2 the Bible
końc|-owy 0 final, closing <koniec ~ADJ:owy
żałos|-ny 150 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 2 closing down, liquidation, removal <likwidować ~INTL:cja
za-|łoż|-yciel 117 founder <założyć ~SFX:agent
za-|prosz|-enie 3 invitation <zaprosić ~NOM:vn
sól 855 salt
nie-|ruch|-om|-ość 9 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
równ|-ość 9 equality <równy ~SFX:osc
elita 19 elite
z-|muszać 7 to force, to make (someone do something) <zmusić =zmusić ~ASP:ipf
szyja 185 neck
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 75 marshal; speaker (of parliament)
polec|-enie 3 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
doba 191 24 hours, day and night; era
po-|czuć 156 to feel, to sense; to smell <czuć =czuć ~ASP:pf
wy-|różn|-iać 7 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-enie 3 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 2 ideology
dieta 19 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 8 limit
zbior|-nik 18 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 3 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 3 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 9 audience, spectators, the public <publiczny ~SFX:osc
nick 705 username, (online) nickname
olej 729 oil (for cooking, for an engine)
debil 117 (insulting) moron, idiot
start|-ować 46 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 2 update, updating <aktualizować ~INTL:cja
częsty 109 frequent, common
za-|służ|-yć 14 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 45 mad, crazy, wild <szaleć ~PART:ny
obiec|-ywać 434 to promise <obiecać =obiecać ~ASP:ipf
przed-|się|wzię|-cie 33 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 7 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 17 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
Dania 2 Denmark
pra|-nie 3 laundry, washing <prać ~NOM:vn
zwyczaj|-ny 6 ordinary, usual, common <zwyczaj ~ADJ:ny
kiepski 11 lousy, poor, bad
Karol 95 a man’s name
delikatny 6 delicate, gentle
osobny 0 separate
u-|kraść 472 to steal <kraść =kraść ~ASP:pf
świąt|-ynia 170 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 7 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 24 the left (in politics) <lewy #|thing
gala 79 gala, awards ceremony
nud|-ny 6 boring, dull <nuda ~ADJ:ny
masło 260 butter
mit 8 myth
u-|stanowić 182 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
logika 22 logic
rocz|-ek 813 first birthday; a year old <rok ~DIM:m
miecz 60 sword
rol|-nicz|-y 21 agricultural, farming <rolnik
szkod|-liwy 40 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 8 announcement, message <komunikować
kalendarz 60 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
sam|-o-|rząd 30 local government, self-government <rząd ~CMP:compound #self||government
danie 3 dish, course (of a meal)
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 31 imagination <wyobrazić #||(noun)
przysięgać 25 to swear, to vow <przysiąc =przysiąc
wstydz|-ić 321 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 19 rocket, missile; (tennis) racket
interwen|-cja 2 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 1 entertainment, fun, pastime <rozrywać ~NOM:ek
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
rock 18 rock (music)
nie-|bez-|piecz|-eństwo 15 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 7 to suspect
redak|-cja 2 editorial office, editors; editing <redagować ~INTL:cja
zatoka 22 bay, gulf; sinus
mina 5 expression, face; mine (explosive)
sława 5 fame; celebrity
imperium 51 empire
Donald 195 a man’s name
pod-|kreślić 49 to emphasise, to stress; to underline <kreślić =podkreślać #under
tajemn|-icz|-y 21 mysterious <tajemnica
radzie|-cki 11 Soviet <rada ~ADJ:ski #council
morda 34 muzzle, snout; gob (rude)
agresja 2 aggression
po-|mor|-ski 11 of Pomerania, Pomeranian <Pomorze ~ADJ:ski #along|sea
Toruń 116 Toruń (a city)
obchód 70 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 42 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 33 back (of a chair); support <oprzeć ~NOM:vn
o-|kręg 13 district; (electoral) constituency <krąg #around
ginąć 395 to perish, to be killed; to get lost =zginąć
cywilizacja 2 civilisation
transmi|-sja 2 broadcast, transmission <transmitować ~INTL:cja
kumpel 662 mate, pal
reprezent|-ant 43 representative; (national) team player <reprezentować #|one who
sław|-ny 6 famous <sława ~ADJ:ny
prze-|widzieć 803 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 5 alternative
za-|baw|-ka 1 toy <zabawa #||thing
zajebisty 80 fucking great (vulgar, very common in slang)
za-|twierdzić 52 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 27 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 36 farmer; host, landlord
minimum 51 minimum, at least
personel 54 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 3 demand <żądać ~NOM:vn
mijać 7 to pass, go by <minąć =minąć
szafa 5 wardrobe, cupboard
arena 5 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
pań|-ski 11 your (polite, to a man); lordly <pan ~ADJ:ski
kopia 2 copy
por 50 pore (in the skin); leek
Łukasz 103 a first name
o-|siągać 7 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
studium 51 study (of a subject); training college
instrument 8 instrument
spraw|-o-|zda|-nie 3 report, account <sprawa ~CMP:compound #matter||give
po-|wołać 32 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
do-|staw|-ca 42 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 19 a first name
ego 37 ego
kolej|-n|-ość 9 order, sequence <kolejny ~SFX:osc
cud|-o 543 a marvel, a beauty <cud
po-|przeć 158 to support, to back <przeć =popierać #along
prze-|słucha|-nie 3 interrogation, hearing; audition <przesłuchać ~NOM:vn
o-|puszczać 7 to leave, to abandon; to lower; to skip <opuścić =opuścić ~ASP:ipf
ob-|raz|-a 5 insult, offence <obrazić ~NOM:zero
era 27 era, age
u-|szkodz|-enie 3 damage <uszkodzić ~NOM:vn
kryterium 51 criterion
we-|zwa|-nie 3 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 69 to compare <porównać =porównać ~ASP:ipf
smak|-ować 46 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 95 a first name
architekt|-ura 27 architecture <architekt #|-ure
nastolatek 222 teenager
papieros 67 cigarette <papier
wesel|-e 68 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 558 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 2 Ireland
tabletka 1 tablet, pill
sowiecki 11 Soviet (often disapproving)
motyw|-acja 2 motivation <motywować ~INTL:cja
chmura 27 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 54 scandal, outrage
zamknię|-cie 33 closing, closure <zamknąć ~NOM:vn
archiwum 51 archive, archives
dominować 46 to dominate, to prevail =zdominować
laptop 148 laptop
rzadki 162 rare; thin, runny, sparse
kraść 654 to steal =ukraść
za-|bronić 94 to forbid, to ban <bronić =zabraniać #shut
zaleta 19 advantage, virtue, good point
prawd|-o-|podob|-ny 6 probable, likely <prawda ~CMP:compound #truth||like
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
gardło 114 throat
o-|skarż|-ony 440 the accused, defendant <oskarżyć ~PART:ny
pierścień 116 ring
prysznic 794 shower (in a bathroom)
poezja 2 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
strzel|-ić 49 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 34 a woman’s name
lustro 160 mirror
inteligencja 2 intelligence; intelligentsia
awans 186 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 6 critical <krytyka ~ADJ:ny
u-|kończ|-yć 14 to finish, to complete <kończyć =kończyć #done
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 34 poverty; trouble
smutek 23 sadness, sorrow
Tadeusz 103 a man’s name
mobilny 6 mobile
biologia 2 biology
konserwatywny 0 conservative
przy-|łącz|-yć 14 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
łapać 194 to catch, to grab =złapać
absolwent 43 graduate, former student
wy-|starcz|-ający 21 sufficient <wystarczać ~PART:acy
łaska 22 grace, mercy, favour
sond|-aż 84 opinion poll, survey <sondować #|-age
z-|nikać 17 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 37 anime (Japanese animation)
sojusz 853 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 1 loan <pożyczyć ~NOM:ek
warzywo 15 vegetable
now|-ość 9 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 154 negotiations, talks <negocjować #|-tion
indyj|-ski 11 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 6 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
pierwot|-ny 6 original, primary; primeval <pierwszy ~ADJ:ny
koszula 79 shirt
nie-|wol|-nik 16 slave <niewola ~SFX:nik
przeraż|-ający 21 terrifying <przerażać ~PART:acy
kolumna 5 column; loudspeaker
szkodz|-ić 212 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 169 councillor <rada ~ADJ:ny #council
po-|gadać 100 to have a chat <gadać =gadać #a while
szczegół|-owy 40 detailed <szczegół ~ADJ:owy
gang 13 gang
zł|-ość 9 anger, spite <zły ~SFX:osc
zagadnienie 3 issue, question, problem
słuszny 6 right, fair, justified
transakcja 2 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
Tom 58 a man’s name
Portugalia 2 Portugal
wyraź|-ny 6 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 244 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 7 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 8 custody, arrest; detention centre
po-|twierdz|-enie 3 confirmation <potwierdzić ~NOM:vn
po-|sług|-iwać 779 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
trój|-ka 1 three, number three; group of three <trzy #|thing
prze-|chow|-ywać 69 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
s-|tar|-cie 33 clash <zetrzeć ~NOM:vn #together
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 3 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
żądać 7 to demand =zażądać
atrakc|-yjny 6 attractive <atrakcja ~INTL:yjny
ścigać 7 to chase, to pursue; (się) to race
skarga 48 complaint
dziesiąt|-ka 1 ten, number ten; (plural) dozens <dziesięć #|thing
chuj|-owy 0 shitty, crap (vulgar) <chuj ~ADJ:owy
słow|-nik 18 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 11 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 1 cube; ankle; dice <kość ~DIM:fn
sfera 27 sphere, area
trag|-iczny 6 tragic <tragedia ~INTL:yczny
pieśń 752 song (solemn or traditional), hymn
grosz 60 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 3 study, paper; working out <opracować ~NOM:vn
Edward 195 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
liść 673 leaf
kompetencja 2 competence, skill; powers (in the plural)
głos|-ić 223 to proclaim, to preach <głos #|(verb)
olbrzym|-i 55 huge, gigantic <olbrzym
dyskutować 12 to discuss, to debate =przedyskutować
Stefan 58 a man’s name
wład|-ca 42 ruler, sovereign <władać ~SFX:agent
zlec|-enie 3 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 3 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 2 integration <integrować ~INTL:cja
Ukrain|-iec 231 Ukrainian (a man) <Ukraina ~SFX:inhab
z-|walcz|-ać 7 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf #||keep …ing
kolonia 2 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
gol 264 goal (in sport)
straż|-nik 16 guard, warden <straż ~SFX:nik
Kinga 48 a woman’s name
męcz|-yć 71 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 3 entitlement, right <uprawnić ~NOM:vn
pakiet 8 package, packet, bundle
towarzysz 36 companion; comrade
u-|moż|-liw|-ić 44 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 2 orientation; sense of direction <orientować ~INTL:cja
centrala 79 headquarters, head office; switchboard
łańcuch 171 chain
wy-|klucz|-yć 14 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 2 pressure
Argentyna 5 Argentina
wielkopols|-ki 11 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
turyst|-yka 22 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 278 tribe
Rafał 168 a man’s name
sprzątać 7 to clean, to tidy up, to clear away =posprzątać
brzydki 162 ugly; nasty, bad
Iran 4 Iran
legia 2 legion (as in the French Foreign Legion)
u-|czc|-iwy 40 honest, fair <uczcić #||(adjective)
konwencja 2 convention
wy-|puścić 78 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 6 hungry <głód ~ADJ:ny
aktor|-ka 1 actress <aktor ~SFX:fem
u-|szkodz|-ić 52 to damage, to injure <szkodzić =uszkadzać #done
ze-|psuć 104 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
kra|-ina 5 land, region <kraj #|(noun)
pod-|sum|-owa|-nie 3 summary <podsumować ~NOM:vn
rozum 4 reason, mind, intellect
dążyć 172 to strive (for: do), to aim (at: do)
chwał|-a 115 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 18 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 7 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 2 discrimination <dyskryminować ~INTL:cja
z-|badać 32 to examine, to investigate, to test <badać =badać ~ASP:pf
o-|toczyć 14 to surround, to encircle <toczyć =otaczać #around
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 205 threshold, doorstep
sport|-owiec 124 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
legalny 6 legal, lawful
totalny 0 total, complete
liberal|-ny 6 liberal <liberał ~ADJ:ny
ambasador 353 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 60 corridor, hallway
grzyb 309 mushroom, fungus
od-|czuwać 7 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 3 expression <wyrazić ~NOM:vn
brud|-ny 6 dirty <brud ~ADJ:ny
za-|tytuł|-ować 66 to title, to give a title to <tytułować =tytułować ~ASP:pf
metro 217 underground, metro
cola 2 cola
do-|puścić 78 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 61 privilege
cen|-ić 525 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
bój 98 battle, combat
gór|-ski 11 mountain-, of the mountains <góra ~ADJ:ski
za-|wiesić 97 to hang up; to suspend <wieszać =zawieszać #for keeps
po-|pełn|-iać 7 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf #||keep …ing
portret 8 portrait
warta 19 guard, guard duty
we-|zwać 130 to summon, to call <zwać =wzywać #up
junior 29 junior (in sport or a firm)
kontynent 8 continent
Mariusz 103 a man’s name
instal|-acja 2 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 18 ingredient, component <skład ~SFX:nik
szerok|-ość 9 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 16 miner <góra ~SFX:nik
puścić 78 to let go, to release; to play (music) =puszczać
o-|płacać 7 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 1 a first name
paznokieć 419 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 8 priority
śliczny 6 lovely, pretty
kuzyn 53 cousin
za-|mieścić 78 to publish, to post, to place <mieścić =zamieszczać #to a place
za-|liczać 7 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 486 to punish <karać =karać ~ASP:pf
wykonaw|-ca 42 performer; contractor <wykonać ~SFX:agent
Antoni 501 a man’s name
po-|równ|-ać 32 to compare <równać =porównywać #done
ob-|sług|-iwać 111 to serve (customers); to operate (a machine) <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 20 sack, bag <wór ~DIM:m
na-|rusz|-enie 3 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 51 laboratory, lab
dot|-acja 2 subsidy, grant <dotować ~INTL:cja
rocz|-nik 18 year group, vintage; yearbook <roczny ~SFX:nik
oś 291 axis; axle
waluta 19 currency
domena 5 domain, field; (internet) domain
gest 88 gesture
gust 611 taste (what one likes)
ropa 5 crude oil, petroleum; pus
po-|dziwiać 7 to admire <dziwić #(faded)|wonder
wóz|-ek 20 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 15 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
komun|-ista 41 communist <komunizm ~INTL:ista
o-|pan|-ować 10 to bring under control; to master (a skill) <panować =opanowywać #all over|master
chęt|-ny 6 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 81 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 70 circumference; circuit; district <obwodzić ~NOM:zero
potwór 785 monster
współ-|prac|-ownik 16 co-worker, associate, collaborator <pracownik
Beata 19 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 33 takeover; excitement <przejąć ~NOM:vn
przed|-ni 55 front, at the front <przód #|(adjective)
zdrad|-a 34 betrayal, treason; infidelity <zdradzić
łódz|-ki 11 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 3 arrest <aresztować ~NOM:vn
wisieć 939 to hang
wz-|górz|-e 68 hill <góra #up
Litwa 5 Lithuania
u-|zbro|-ić 157 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
kult 8 cult, worship
van 67 van, people carrier
końc|-ówka 1 ending, final part; tip <końcowy
sprawiedliwy 40 just, fair
ankieta 19 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 19 fleet
docierać 17 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 228 Rzeszów (a city in Poland)
marynar|-ka 1 jacket (of a suit); navy <marynarz #|thing
nerw 4 nerve
pieszy 138 walking, on foot; pedestrian
intencja 2 intention
bieżący 21 current; running (water)
wygod|-ny 6 comfortable, convenient <wygoda ~ADJ:ny
sok 13 juice; sap
wczoraj|-szy 138 yesterday’s <wczoraj #|of …
za-|nie-|czyszcz|-enie 3 pollution <zanieczyścić ~NOM:vn
Katarzyna 5 a first name
piln|-ować 12 to guard, to watch over, to look after <pilny =przypilnować ~VRB:ować #diligent
Ida 34 a woman’s name
gromadz|-ić 137 to gather, to collect <gromada =zgromadzić #|(verb)
od-|woła|-nie 3 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 2 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 332 Opole (a city)
czekolada 34 chocolate
kopać 194 to dig; to kick =wykopać
naczynie 3 dish, vessel, container
u-|sta|-l|-enie 3 finding, arrangement <ustalić ~NOM:vn
makijaż 84 make-up
z-|gromadz|-ić 52 to gather, to collect, to assemble <gromadzić =gromadzić ~ASP:pf
po-|lecieć 339 to fly, to go by plane; to rush off <lecieć =lecieć #off
filtr 356 filter
skraj|-ny 6 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready =przyszykować
za-|pal|-enie 3 inflammation <zapalić ~NOM:vn #starting|burn
Szwajcaria 2 Switzerland
spektakl 54 performance, show, play
nagły 143 sudden, urgent
tendencja 2 tendency, trend
wy-|buchnąć 956 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 127 girl (literary); (plural) girls
trawa 5 grass
randka 1 date (a romantic meeting)
wart|-ości|-owy 40 valuable <wartość ~ADJ:owy
orzeł 732 eagle; (orzeł czy reszka) heads
Zbigniew 58 a man’s name
świade|-ctwo 15 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 11 Mexican <Meksyk ~ADJ:ski
figura 27 figure, shape; statue; chess piece
ćwiczyć 71 to practise, to exercise, to train =poćwiczyć
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Bruksela 2 Brussels
łapa 5 paw; hand, mitt (informal)
antena 5 aerial, antenna; (na antenie) on air
po-|z-|o-|staw|-iać 7 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf #||||keep …ing
toaleta 19 toilet
mokry 166 wet
nagi 220 naked, bare
obywatel|-stwo 15 citizenship <obywatel ~SFX:stwo
surowy 40 raw; strict, severe, harsh
mięsień 426 muscle <mięso
gubernator 29 governor
inwest|-or 29 investor <inwestować #|one who
rezygn|-acja 2 resignation, giving up <rezygnować ~INTL:cja
krawędź 316 edge, brink
kij 179 stick, pole
praw|-ica 24 the right (in politics) <prawy #|thing
kancelaria 2 law firm, office; chancellery
za-|liczyć 14 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
ś-|cis|-ły 480 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 2 Norway
konsum|-ent 43 consumer <konsumować #|one who
gwaranc|-ja 2 guarantee, warranty <gwarantować #|(noun)
deska 1 board, plank
izrael|-ski 11 Israeli <Izrael ~ADJ:ski
stara|-nie 3 effort <starać ~NOM:vn
smok 62 dragon
z-|nies|-ienie 3 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
od-|dych|-ać 17 to breathe <dech =odetchnąć #(faded)||(verb)
ambasada 34 embassy
Ryszard 195 a man’s name
tok 13 course, progress; (w toku) under way
Aleksander 287 a man’s name
kamien|-ica 24 town house, old block of flats <kamień #|thing
generacja 2 generation
polka 1 polka (the dance)
tabela 79 table (of data), chart
wy-|płat|-a 19 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 3 link, connection <powiązać ~NOM:vn
prywatn|-ość 9 privacy <prywatny ~SFX:osc
klinika 22 clinic, teaching hospital
Olsztyn 64 Olsztyn (a city in north-east Poland)
ulegać 17 to give in, to yield; to undergo <ulec =ulec
Kazimierz 410 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 54 appeal; assembly, roll call
piłk|-ar|-ski 11 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 9 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 3 treatment <traktować ~NOM:vn
zupa 5 soup
za-|mieszk|-iwać 111 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 93 cow
transfer 26 transfer
duch|-owy 0 spiritual <duch ~ADJ:owy
kilkaset 637 several hundred <kilka
Sara 27 a woman’s name
cenzura 27 censorship
radykalny 6 radical, drastic
lek|-ar|-ski 11 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 48 merit, credit, service <zasłużyć ~NOM:zero
Smoleńsk 18 Smolensk (a city in Russia)
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
tygod|-nik 18 weekly (magazine) <tydzień ~SFX:nik
zabytek 23 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
lubel|-ski 11 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 58 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dziwka 1 whore (vulgar)
dyscyplina 5 discipline; branch (of sport, science)
prze-|nies|-ienie 3 transfer <przenieść ~NOM:vn
wy-|twarzać 7 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
lew 671 lion
suka 22 female dog; bitch (an insult)
chaos 4 chaos
piw|-nica 24 cellar, basement <piwo #|thing
dystrybu|-cja 2 distribution <dystrybuować ~INTL:cja
nie-|dawny 0 recent <dawny ~ADJ:neg #not|of long ago
obrzyd|-liwy 40 disgusting, revolting <obrzydzić ~ADJ:liwy
ciekaw|-ost|-ka 1 interesting fact, curiosity <ciekawy #||thing
prze-|tłumacz|-yć 14 to translate <tłumaczyć =tłumaczyć #across
honor|-owy 0 honorary; honourable <honor ~ADJ:owy
Rumunia 2 Romania
rzesza 24 crowd, throng, masses; (Rzesza) Reich
Joanna 5 a first name
z-|włok|-a 22 delay <zwlekać ~NOM:zero
społeczn|-ości|-owy 0 community; social (media, networks) <społeczność ~ADJ:owy
marketing 13 marketing
komenda 34 command; police headquarters
troska 22 care, concern, worry
okup|-acja 2 occupation (by an army) <okupować ~INTL:cja
za-|sad|-niczy 21 fundamental, basic, essential <zasada #||(adjective)
po-|woła|-nie 3 vocation, calling; call-up <powołać ~NOM:vn
ob-|alić 49 to overthrow, topple; to refute <walić =obalać #over|knock down
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
miękki 162 soft
Słowacja 2 Slovakia
śmierdzieć 892 to stink, to smell bad
skutecz|-n|-ość 9 effectiveness <skuteczny ~SFX:osc
szyba 5 window pane, sheet of glass
Małgorzata 19 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 6 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 36 genius
płuco 262 lung
pod-|wyż|-ka 1 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
polecić 59 to recommend; to instruct, to order =polecać
po-|rwać 130 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
przyjazn|-y 461 friendly <przyjaźń
od-|set|-ek 20 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
bad|-acz 36 researcher, scholar <badać ~SFX:agent
hit 8 hit, big success
katedra 27 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 3 hunt, hunting <polować ~NOM:vn
tarcza 24 shield; target; dial, disc
Roman 58 a man’s name
czapka 1 cap, hat
koszmar 26 nightmare
etniczny 0 ethnic
płacz 61 crying, weeping <płakać
ture|-cki 11 Turkish <Turek ~ADJ:ski
portfel 141 wallet; portfolio
pistolet 8 pistol, gun
za-|wiesz|-enie 3 suspension <zawiesić ~NOM:vn
płaski 11 flat
marny 6 poor, meagre, miserable
kardynał 168 cardinal
notat|-ka 1 note, memo <notować ~NOM:ek
o-|strzeż|-enie 3 warning <ostrzec ~NOM:vn
kształt|-ować 12 to shape, form <kształt =ukształtować ~VRB:ować
raj 61 paradise
formuła 115 formula, set form of words
log|-iczny 6 logical <logika ~INTL:yczny
stal 253 steel
Austria 2 Austria
identyczny 0 identical
z-|mierz|-yć 14 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 118 excellent, superb, outstanding
wy-|wodz|-ić 137 to derive; (się) to come (from: z) <wodzić =wywieść #out
osa 5 wasp
z-|bliż|-yć 14 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
tura 27 round (of voting, talks)
roz-|szerz|-enie 3 extension, widening <rozszerzyć ~NOM:vn
Belgia 2 Belgium
świadcz|-enie 3 benefit (payment), service <świadczyć ~NOM:vn #provide
kontynu|-acja 2 continuation; sequel <kontynuować ~INTL:cja
bohater|-ka 1 heroine; main character (a woman) <bohater ~SFX:fem
senior 29 senior citizen; senior, elder
emocjon|-alny 0 emotional <emocja ~INTL:alny
promieni|-owa|-nie 3 radiation <promieniować ~NOM:vn
Serbia 2 Serbia
un|-ijny 0 EU-, of the European Union <unia ~INTL:yjny
czerpać 194 to draw, to get, to derive (from: z) =zaczerpnąć
Barcelona 5 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 8 passport
protokół 257 minutes, official report; protocol
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 8 accent; stress, emphasis
Chicago 37 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 33 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
Arab 58 an Arab
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 7 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 2 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 11 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 11 student-, students’ <student ~ADJ:ski
pudeł|-ko 56 box, small box <pudło ~DIM:fn
wy-|pełn|-iać 7 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-yć 14 to protect, to secure, to safeguard <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
od-|d|-any 0 devoted <oddać ~PART:ny #away|give
toreb|-ka 1 handbag; small bag, packet <torba ~DIM:fn
za-|ginąć 145 to go missing, to get lost <ginąć =ginąć #away
o-|czyśc|-ić 78 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 38 original
półka 1 shelf
oszczędn|-ość 9 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 8 Madrid
mierz|-yć 71 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 1 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 3 query, inquiry <zapytać ~NOM:vn
ceremonia 2 ceremony
Kijów 228 Kyiv
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 23 sand
cierp|-liw|-ość 9 patience <cierpliwy ~SFX:osc
ze-|mst|-a 232 revenge <zemścić #|avenge
pielęgn|-iar|-ka 1 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 2 manipulation <manipulować ~INTL:cja
szkło 335 glass (the material)
opona 5 tyre
od-|czu|-cie 33 feeling, sensation <odczuć ~NOM:vn
kosz 60 basket, bin; basketball (informal)
skromny 6 modest, humble
za-|trzyma|-nie 3 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 11 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 3 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 1 dose <dawać ~NOM:ek
rzym|-ski 11 Roman <Rzym ~ADJ:ski
dochodz|-enie 3 investigation <dochodzić ~NOM:vn
smacz|-ny 6 tasty, delicious <smak ~ADJ:ny
puszcza 24 primeval forest, wilderness
uniwersalny 6 universal; all-purpose
za-|reagować 244 to react, to respond <reagować =reagować ~ASP:pf
robocz|-y 21 working, work; draft <robota
inspirować 12 to inspire =zainspirować
ewolucja 2 evolution
alarm 4 alarm, alert
Dawid 195 a man’s name
nad-|zwyczaj|-ny 0 extraordinary, exceptional <zwyczajny #beyond
przod|-ek 75 ancestor, forefather <przód #|one who
kurtka 1 jacket
parking 13 car park
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
Maryja 322 the Virgin Mary
bez-|roboci|-e 68 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
powiat|-owy 0 county, district <powiat ~ADJ:owy
boles|-ny 150 painful, sore <ból ~ADJ:ny
tunel 54 tunnel
za-|rob|-ek 23 earnings, pay <zarobić ~NOM:ek
witryna 5 website; shop window, display case
potęga 48 power, might
roz-|szerz|-yć 14 to widen, to extend, to expand <szerzyć =rozszerzać #outwards
po-|godzić 768 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 34 advice, consultation <poradzić ~NOM:zero
na-|razić 119 to expose (to: na), put at risk <razić =narażać #|strike
na-|rod|-ow|-ość 9 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 3 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 6 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 11 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 58 guardian, carer, supervisor <opieka #|one who
kłócić 294 (się) to quarrel, argue =pokłócić
meta 19 finishing line, finish
tlen 4 oxygen
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 3 message (of a book, a film) <przesłać ~NOM:vn
jama 5 pit, den, burrow; cavity
wąż 924 snake; hose
twierdza 24 fortress, stronghold
ze-|rwać 130 to tear off; to pick; to break up (with: z) <rwać =zrywać #off
ryj 179 snout (of a pig); mug, face (rude) <ryć
z-|dziw|-ić 44 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
moneta 19 coin
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 319 bear
nie-|poko|-ić 707 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
s-|pełn|-ienie 3 fulfilment <spełnić ~NOM:vn
do-|rastać 17 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
kraj|obraz 4 landscape, scenery <obraz ~CMP:compound #land|picture
prze-|praszać 17 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
tatu|-aż 84 tattoo <tatuować #|-age
rywal 117 rival
jedn|-ość 9 unity, oneness <jeden ~SFX:osc
z-|mniej|-sz|-ać 7 to reduce, to decrease <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 27 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
od-|dal|-ić 49 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
nurt 8 current, stream; trend
wy-|ląd|-ować 81 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 17 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 2 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 7 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
przekon|-ywać 800 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
wąski 923 narrow, tight
wy-|chować 32 to bring up, to raise <chować =wychowywać #to the end|rear
Artur 126 a man’s name
blok|-ada 34 blockade, block; lock <blokować #|(noun)
korek 20 cork, stopper; traffic jam
o-|głasz|-ać 7 to announce, to declare <ogłosić =ogłosić ~ASP:ipf #||keep …ing
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 41 homosexual, gay man <homoseksualny
Karol|-ina 5 a woman’s name <Karol #|(noun)
panel 54 panel; panel discussion; laminate floorboard
za-|skocz|-enie 3 surprise <zaskoczyć ~NOM:vn
po-|mylić 49 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
skała 115 rock, crag
uczestni|-ctwo 15 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 9 weakness <słaby ~SFX:osc
etat 8 permanent post, full-time job
lina 5 rope, cable
swoboda 107 freedom, ease
słowa|-cki 11 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
gniew 4 anger, wrath
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniazdo 596 nest; electric socket
autorytet 8 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do) <stosować =dostosowywać #to fit
zdraj|-ca 42 traitor <zdradzić ~SFX:agent
trwa|-nie 3 duration <trwać ~NOM:vn
Adrian 58 a man’s name
ów|czes|-ny 152 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 93 rebuilding, reconstruction <odbudować #||(noun)
słuch|-awka 1 (phone) receiver, earphone, headphone <słuchać ~SFX:tool #hear|thing for
świecić 294 to shine, to glow =zaświecić
u-|kończ|-enie 3 completion <ukończyć ~NOM:vn
szkol|-nictwo 15 education system, schools <szkolny ~SFX:stwo
poniż|-szy 138 the following, given below <poniżej #|of …
ław|-ka 1 bench; (school) desk <ława ~DIM:fn
wrażliwy 40 sensitive (to: na)
chrześcijań|-stwo 15 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 1 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 259 both (a man and a woman)
z-|obo-|wiąza|-nie 3 commitment, obligation <zobowiązać ~NOM:vn
pułk|-ownik 16 colonel <pułk ~SFX:nik
szczebel 178 rung (of a ladder); level, rank
mił|-oś|-nik 16 enthusiast, fan, lover (of something) <miłość ~SFX:nik
Natalia 2 a woman’s name
po-|chwal|-ić 49 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 63 Congo
po-|mył|-ka 1 mistake; wrong number <pomylić ~NOM:ek
stypendium 51 scholarship, grant
tkwić 258 to be stuck, to stay; to lie (in: w)
błęd|-ny 6 wrong, mistaken <błąd ~ADJ:ny
skakać 843 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 60 copy (of a book), specimen
rura 27 pipe, tube
piąt|-ka 1 a five (number, school mark); high five <piąty #|thing
obo-|wiąz|-ujący 21 in force, binding <obowiązywać ~PART:acy
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 494 to want, to be willing, to care to <chcieć =chcieć #done
kciuk 18 thumb
Laura 27 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
żyła 115 vein
przy-|by|-cie 33 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 7 to hide, to put away; to bury; (się) to hide =schować
konfederacja 2 confederation, confederacy
broda 107 beard; chin
muzułmań|-ski 11 Muslim <muzułmanin ~ADJ:ski
Kielce 176 Kielce (a city)
fotel 585 armchair, seat
s-|krzyż|-owa|-nie 3 crossroads, junction <skrzyżować ~NOM:vn
mechanika 22 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 34 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 67 yuan (the Chinese currency)
za-|szkodz|-ić 206 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 1 contribution, premium, membership fee <składać ~NOM:ek #together|put
w-|kurw|-iać 76 to piss off, to make furious (vulgar) <wkurwić =wkurwić ~ASP:ipf #||keep …ing
pysz|-ny 6 delicious; proud, haughty <pycha ~ADJ:ny
stado 284 herd, flock
dostrzec 304 to notice, to spot =dostrzegać
narracja 2 narration, narrative
pachnieć 740 to smell (of something), to smell nice
śmiert|-elny 6 fatal, deadly, mortal <śmierć ~ADJ:ny
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 3 claim; theorem <twierdzić ~NOM:vn
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 3 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 2 ammunition
za-|działać 100 to work, to take effect; to act <działać =działać ~ASP:pf
rud|-a 34 ore; a red-haired woman <rudy
po-|święc|-enie 3 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 87 to move or take back; (się) to step back <cofać =cofać
za-|koch|-any 0 in love (with: w) <zakochać ~PART:ny #lost in it|love
farba 5 paint, dye
Gabriel 95 Gabriel
prawd|-o-|podob|-ieństwo 15 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
za-|strzel|-ić 49 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 3 permit, licence <zezwolić ~NOM:vn
sięgnąć 471 to reach (for: po; up to: do) =sięgać
kar|-ać 628 to punish <kara =ukarać #|(verb)
śled|-czy 21 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 147 penis
miś 694 teddy bear, bear
ulga 48 relief; discount, (tax) allowance
korupcja 2 corruption
u-|zależ|-n|-ić 39 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
Kalifornia 2 California
strzel|-ec 422 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 1 vaccine <szczepić
ze-|staw|-ienie 3 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 2 mafia
kreatyw|-ny 6 creative <kreować ~ADJ:ny
za-|dbać 32 to take care (of: o), to see to <dbać =dbać ~ASP:pf
kształc|-enie 3 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 3 packaging, packet, wrapping <opakować ~NOM:vn
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
ślepy 0 blind
Henryk 187 a man’s name
o-|krąg|-ły 143 round <krąg #all around||…-ed
żeń|-ski 11 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 83 birth <narodzić #||(noun)
program|-ować 86 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste <marny =zmarnować ~VRB:ować
ryż 61 rice
rozporządzenie 3 regulation, decree
seminarium 51 seminar; seminary (for priests)
Monika 22 a first name
zaawansowany 0 advanced
po-|dążać 17 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 2 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 22 panic
gorącz|-ka 1 fever, temperature; frenzy <gorący #|thing
puszczać 7 to let go, to release; to play (music) <puścić =puścić
pust|-ynia 170 desert <pusty ~SFX:place #empty|place
brutalny 6 brutal, violent
wściek|-ły 143 furious, mad; rabid <wściec #|…-ed
ład|-unek 23 load, cargo; (electric) charge <ładować ~NOM:ek
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
groź|-ny 6 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 2 documentation, records <dokumentować ~INTL:cja
ubogi 478 poor
puszka 1 tin, can
solidny 6 solid, sturdy; reliable
u-|sta|-l|-ać 7 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 11 nearby, neighbouring <bliski #by
mądr|-ość 9 wisdom <mądry ~SFX:osc
funt 216 pound (money or weight)
model|-ka 1 model (a woman) <model ~SFX:fem
o-|cal|-ić 49 to save, rescue <cały =ocalać ~VRB:ić #make
komedia 2 comedy
atrakcja 2 attraction
dokona|-nie 3 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 5 Częstochowa (a city in Poland)
asyst|-ent 43 assistant <asystować #|one who
Mars 67 Mars
po-|ran|-ek 430 morning <ranek #(faded)
podejrz|-enie 3 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 8 secret
Tokio 37 Tokyo
pozór 77 (false) appearance; (na pozór) seemingly
Kamil 103 Kamil
dostrzegać 7 to notice, to see <dostrzec =dostrzec
częstotliw|-ość 9 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 1 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 16 warrior <wojować ~SFX:nik
do-|cen|-ić 94 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 2 demonstration, protest <demonstrować ~INTL:cja
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
architekt 43 architect
u-|spoko|-ić 157 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
koncern 4 large corporation, group
namiot 8 tent
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
wątroba 191 liver
horror 26 horror film, horror
traktat 8 treaty; treatise
giełda 34 stock exchange
o-|strzegać 7 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
prze-|prosić 97 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 23 kiss <pocałować ~NOM:ek
płat|-ek 20 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 429 insurgent, fighter in an uprising <powstanie ~SFX:agent
zapobiec 987 to prevent =zapobiegać
surow|-iec 142 raw material <surowy #|thing
fotka 1 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
uderzać 7 to hit, to strike <uderzyć =uderzyć
gałąź 586 branch, bough
od-|dech 721 breath, breathing <oddychać ~NOM:zero
plec|-ak 18 rucksack, backpack <plecy #|thing
komisarz 36 commissioner; police inspector
porucznik 16 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 47 less than, not quite (a whole) <cały ~ADJ:neg
wołać 7 to call, to shout =zawołać
ciężar 26 weight, load, burden <ciężki
o-|minąć 96 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 390 twelve
ode-|zwać 302 (się) to speak up; to get in touch <zwać =odzywać #back
form|-alny 6 formal, official <forma ~INTL:alny
po-|woł|-ywać 69 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 29 sponsor
testament 8 will (the document), testament
australij|-ski 11 Australian <Australia ~ADJ:ski
s-|chować 32 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 134 mud
za-|gini|-ony 45 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
przerażać 106 to terrify, to scare, to horrify <przerazić =przerazić
karmić 161 to feed; to breastfeed =nakarmić
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 32 to cheat, to deceive, to trick =oszukiwać
o-|garniać 17 to overcome, to seize; to grasp, to sort out <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
przy-|zwycza|-ić 234 to accustom; (się) to get used (to: do) <zwyczaj =przyzwyczajać #to||(verb)
prób|-ka 1 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 16 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 95 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 17 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 111 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 2 breeding, rearing, growing <hodować #|(noun)
Indiana 5 Indiana (a US state)
Radom 276 Radom (a city in Poland)
sprzecz|-ny 6 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 30 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 6 dark, gloomy <mrok ~ADJ:ny
starczyć 91 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 15 journalism <dziennikarz ~SFX:stwo
cienki 535 thin, fine; weak
pierdoła 336 (rude) useless person; (rude) trifle
charytatywny 0 charity, charitable
mebel 178 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
małpa 5 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
milczeć 136 to be silent, say nothing
zasnąć 277 to fall asleep =zasypiać
Hanna 5 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 55 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 21 food, grocery <spożywać #|||(adjective)
ogóln|-o-|pol|-ski 11 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 9 curiosity <ciekawy ~SFX:osc #curious
zagadka 1 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 111 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 34 parade
komora 233 chamber
przy-|bywać 17 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 143 distant, remote
uraz 4 injury, trauma <urazić
sankcja 2 sanction, penalty
pedał 38 pedal; (very offensive) a gay man
u-|pewn|-ić 328 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
podłoże 447 ground, base; substrate; underlying cause
trud 30 effort, toil, hardship
monitor 50 monitor, screen
bariera 27 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 27 a first name
wariant 8 variant, option
incydent 8 incident
pod-|sumow|-ywać 197 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 6 diverse, varied <różny ~CMP:compound #different||kind
karma 5 animal feed, pet food; karma
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 3 reinforcement <wzmocnić ~NOM:vn
średn|-ica 24 diameter <średni #middle|thing
od-|różn|-ić 328 to distinguish, to tell apart <różnić =odróżniać #away
wrocław|-ski 11 of Wrocław <Wrocław ~ADJ:ski
głąb 593 depth, interior
kat 634 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 8 exercise book, notebook
Kolumbia 2 Colombia
po-|ruszyć 14 to move; to raise (a subject) <ruszyć =poruszać #done|move
szatan 874 Satan
inspektor 29 inspector
moderniz|-acja 2 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
zdradzić 52 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 56 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 5 lamp, light
reżim 4 regime
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
schemat 8 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 27 lodgings, quarters
otwór 77 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 61 ball (a formal dance)
rycerz 36 knight
ryzyk|-ować 108 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 26 measurement <mierzyć ~NOM:zero #done
półtora 791 one and a half <pół
demon 67 demon
prze-|mów|-ienie 3 speech <przemówić ~NOM:vn
Magdalena 5 a woman’s name
miss 310 beauty queen, Miss (as in Miss World)
klęska 22 defeat, disaster
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 5 ruin
są-|sied|-ni 55 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 58 a man’s name
przy-|należ|-n|-ość 9 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 2 verification, check <weryfikować ~INTL:cja
filozof 58 philosopher <filozofia
różn|-o-|rod|-n|-ość 9 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 16 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 6 handsome, good-looking
właściw|-ość 9 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 253 bath, bathing <kąpać #|(noun)
kryminalny 0 criminal; crime (novel, film)
duń|-ski 11 Danish <Dania ~ADJ:ski
form|-acja 2 formation; unit, group <formować ~INTL:cja
nie-|właściwy 0 wrong, inappropriate <właściwy ~ADJ:neg
moraln|-ość 9 morality, morals <moralny ~SFX:osc
cze|-ski 11 Czech <Czechy ~ADJ:ski
akcept|-acja 2 acceptance, approval <akceptować ~INTL:cja
u-|za-|sad|-n|-ić 39 to justify, to give reasons for <zasada =uzasadniać #make||||(verb)
lalka 1 doll
korzyst|-ny 6 favourable, advantageous <korzyść ~ADJ:ny
reklam|-owy 0 advertising, promotional <reklama ~ADJ:owy
hałas 4 noise, din
sił|-ownia 31 gym, weights room <siła ~SFX:place
kompozy|-cja 2 composition <komponować ~INTL:cja
katalog 13 catalogue; folder (on a computer)
dokument|-alny 0 documentary (as in film) <dokument ~INTL:alny
po-|zew 789 lawsuit, writ <pozwać ~NOM:zero
bunt 8 rebellion, revolt, mutiny
ideał 38 ideal, perfect example
miód 70 honey; mead
ogon 64 tail
bab|-ka 1 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 7 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 3 justification, grounds <uzasadnić ~NOM:vn
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
reszt|-ka 1 leftover, remnant, scrap <reszta ~DIM:fn
dal 253 the distance; (skok w dal) long jump
afryk|-ański 11 African <Afryka ~ADJ:ski
nie-|chęć 9 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 83 apology, apologies <przeprosić #||(noun)
Krystyna 5 a woman’s name
wz-|moc|-n|-ić 39 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
świe|-cki 11 secular, lay <świat ~ADJ:ski
promień 116 ray, beam; radius
klawiat|-ura 27 keyboard <klawisz #|-ure
przerazić 119 to terrify, to horrify =przerażać
kubek 20 mug, cup
ranga 48 rank, status, importance
aleja 185 avenue, tree-lined path
t|-amt|-ejszy 138 local, of that place <tam #||of …
krąż|-yć 123 to circle, circulate, go round <krąg #|(verb)
klasyfik|-acja 2 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 1 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełn|-iać 7 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf #||keep …ing
Władysław 58 a man’s name
ob-|rad|-y 83 debates, proceedings <radzić #about|advise
identyfik|-acja 2 identification <identyfikować ~INTL:cja
Sofia 2 Sofia (the capital of Bulgaria)
szal|-eć 405 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 5 icon
o-|późn|-ienie 3 delay <opóźnić ~NOM:vn
u-|względn|-ić 39 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 42 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 11 Swedish <Szwed ~ADJ:ski
dramat|-yczny 6 dramatic <dramat ~INTL:yczny
staż 84 internship, placement; length of service
Włoch 298 Italian (a man)
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
u-|trudn|-iać 7 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf #||keep …ing
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
spisek 23 conspiracy, plot
strumień 116 stream
lesbijka 1 lesbian
kapłan 53 priest
Afganistan 4 Afghanistan
okrutny 6 cruel
potomek 75 descendant
guma 5 rubber; chewing gum
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
trzydzieści 378 thirty
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 2 breakdown, failure, outage
wiary|god|-ny 6 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 186 love affair; romance (novel)
po-|święc|-ać 7 to devote, to sacrifice; to consecrate <poświęcić =poświęcić ~ASP:ipf #||keep …ing
etyka 22 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 5 visa
wóz 202 cart, wagon; car
baz|-ować 46 to be based (on: na), to rely (on: na) <baza ~VRB:ować
refleksja 2 reflection, thought
politechnika 22 technical university
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 17 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 34 lift (in a building)
towarzy|-ski 11 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 26 monastery, convent
wkurzać 17 to annoy, to wind up (informal) <wkurzyć =wkurzyć
cioc|-ia 538 aunt, auntie <ciotka #|(noun)
efekt|-ywny 6 effective, efficient <efekt ~ADJ:ny
reportaż 84 feature, report, documentary
sonda 34 probe; quick opinion poll
bandyta 102 bandit, thug
kłót|-nia 31 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 349 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 1 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 56 desk <biuro ~DIM:fn
chata 19 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowa|-nie 3 thanks <podziękować ~NOM:vn
trup 67 corpse, dead body
ciuch 171 (informal) garment; (plural) clothes
za-|sila|-nie 3 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 11 Latin <łacina ~ADJ:ski
kretyn 53 idiot, moron (an insult)
wy-|różn|-ienie 3 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 1 pillow, cushion
specjal|-izować 475 (się) to specialise (in: w) <specjalny =wyspecjalizować ~VRB:ować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 205 requirement <wymagać
strasz|-yć 71 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
zgon 4 death (official)
wy-|kląć 345 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
zazdrośc|-ić 994 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
plus 64 plus; advantage
wy-|ruszyć 275 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 69 to bring up, to raise <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 217 feather; fountain pen
owca 738 sheep
byt 8 existence, being; livelihood <być
lord 195 lord
nacjonal|-ista 41 nationalist <nacjonalizm ~INTL:ista
certyfikat 8 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 1 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 23 duel; head-to-head contest <jeden #one by one||thing
przykry 296 unpleasant, upsetting, sad
zakaż|-enie 3 infection <zakazić ~NOM:vn
za-|miesza|-nie 3 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 152 love, romantic <miłość ~ADJ:ny
troll 902 troll
opiek|-ować 129 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 37 Chile
prze-|wod|-nicz|-yć 123 to chair, to preside over <przewodnik #|||(verb)
tk|-anka 1 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 45 educated <wykształcić ~PART:ny
inwazja 2 invasion
u-|jawn|-iać 7 to reveal, to disclose <ujawnić =ujawnić ~ASP:ipf #||keep …ing
pod-|wyż|-sz|-yć 765 to raise, to increase <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 2 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 60 form (to fill in)
smoleńsk|-i 11 of Smolensk (often of the 2010 air crash) <Smoleńsk
milcz|-enie 3 silence <milczeć ~NOM:vn
jaskinia 170 cave
obsesja 2 obsession
od-|puścić 78 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 327 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 148 banana
ster|-ować 12 to steer, to control <ster ~VRB:ować
za-|graż|-ać 17 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf #||keep …ing
dąb 554 oak
kore|-ański 11 Korean <Korea ~ADJ:ski
wy-|rwać 130 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 27 orchestra, band
psuć 218 to break, to spoil; (się) to break down =zepsuć
manga 48 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
zegar 50 clock
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
doświadczyć 14 to experience, to undergo =doświadczać
o-|świat|-a 19 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 1 number one; the lowest school mark <jeden #|thing
Chorwacja 2 Croatia
siat|-ka 1 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 161 to feed, to nourish; to harbour (a feeling) <żywy =wyżywić ~VRB:ić
rodzimy 0 native, home-grown, domestic
cela 79 cell (of a prison, a monastery)
łam 4 column (na łamach: in the pages of) <łamać
oszus|-two 15 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
cyrk 13 circus
nastolat|-ka 1 teenager (a girl) <nastolatek ~SFX:fem
rozsądek 23 common sense, reason
srebro 160 silver (the metal)
straż|-ak 16 firefighter <straż ~SFX:agent
zwyciężyć 14 to win, to triumph, to defeat =zwyciężać
opad 30 rainfall, snowfall, precipitation <opadać
Alan 58 a man’s name
ustrój 98 (political) system
ironia 2 irony
zagłada 34 annihilation, extermination; the Holocaust
o-|skarż|-ać 7 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf #||keep …ing
bud|-ownictwo 15 construction (the industry), building <budować ~SFX:stwo
ob-|razić 119 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
kanapa 5 sofa, couch
czwór|-ka 1 four, number four; group of four <cztery #|thing
ulot|-ka 1 leaflet, flyer <ulotny #|thing
Praga 48 Prague; also a district of Warsaw
zysk|-iwać 279 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 9 pity, mercy
luka 22 gap
do-|wiad|-ywać 174 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 50 litre
mix 695 mix, mixture
po-|kry|-cie 33 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 3 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 1 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 18 guide, handbook <porada ~SFX:nik
wanna 199 bath, bathtub
do-|rob|-ek 23 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery) =naładować
mentaln|-ość 9 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 11 Asian <Azja ~ADJ:ski
Pekin 4 Beijing
z-|łama|-nie 3 fracture, break <złamać ~NOM:vn
słodycz 72 sweetness; (in the plural) sweets <słodki
cywil 375 civilian
mundur 26 uniform (military, police)
kup|-no 15 purchase <kupić #|(noun)
podob|-ieństwo 15 similarity, resemblance <podobny ~SFX:stwo
o-|skarż|-yć 14 to accuse (of: o), to charge <skarżyć =oskarżać #against
prze-|myśl|-enie 3 reflection, thought <przemyśleć ~NOM:vn
Leszek 75 a man’s name
administr|-ator 29 administrator, manager <administrować #|one who
płaszcz 60 coat, overcoat, cloak
krw|-awy 40 bloody <krew #|full of …
ląd|-owa|-nie 3 landing <lądować ~NOM:vn
ran|-ek 20 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 90 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 12 to test <test =przetestować ~VRB:ować
dwoje 259 two (children, or a man and a woman)
Miami 37 Miami
pak|-ować 12 to pack, to wrap <paka =spakować ~VRB:ować
stabilny 6 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 1 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 464 psychiatrist <psychiatria
węzeł 930 knot; junction
laureat 43 prizewinner, laureate
wykon|-awczy 21 executive <wykonać #|(adjective)
podlas|-ki 11 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 58 a man’s name
set 837 set (in tennis, volleyball)
u-|sił|-ować 129 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 2 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 2 resignation, dismissal (from office)
łagodny 6 gentle, mild, soft
biedronka 1 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 15 management, leadership <kierownik ~SFX:stwo
małopols|-ki 11 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
wes-|przeć 925 to support, to help <przeć =wspierać #up
rezerwa 5 reserve; reservation (coolness)
szaf|-ka 1 cupboard, cabinet, locker <szafa ~DIM:fn
z-|gub|-ić 44 to lose; (się) to get lost <gubić =gubić #done
liberał 168 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 68 mercy, compassion
wymag|-ający 21 demanding <wymagać ~PART:acy
ekonom|-ista 41 economist <ekonomia ~INTL:ista
patrol 54 patrol
farma 5 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 440 scholar, scientist <uczyć ~PART:ny
olimpiada 34 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 142 helicopter <śmigło
cebula 79 onion
ode-|rwać 130 to tear off, to tear away <rwać =odrywać #off
śmiesz|-yć 267 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
wy-|słuchać 32 to listen to, to hear out <słuchać =wysłuchiwać #to the end
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 203 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 3 marking, label <oznaczyć ~NOM:vn
kola 2 cola
kapelusz 60 hat (with a brim)
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
współ-|czuć 218 to feel sorry for, to sympathise with <czuć #together
żołądek 20 stomach
egip|-ski 11 Egyptian <Egipt ~ADJ:ski
za-|plecz|-e 90 back room; facilities; backing, support <plecy #behind
gleba 5 soil
kurier 29 courier
ob-|raż|-enie 3 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 124 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 2 use, operation (of machines); exploitation <eksploatować ~INTL:cja
goły 47 naked, bare
Watykan 4 the Vatican
z-|gwałcić 59 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 1 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
bydło 114 cattle; (insulting) rabble
z-|jednocz|-enie 3 unification <zjednoczyć ~NOM:vn
kilogram 64 kilogram <gram
błogosławić 161 to bless =pobłogosławić
osłon|-a 5 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
gdańsk|-i 11 of Gdańsk <Gdańsk
fantazja 2 fantasy, imagination; flair
opera 27 opera; opera house
chrzest 529 baptism, christening
cudzy 21 someone else’s, other people’s
taktyka 22 tactics
anim|-acja 2 animation <animować ~INTL:cja
druk 13 print, printing; printed form
kabel 178 cable
ambicja 2 ambition
nie-|szczęście 33 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 93 buildings, development; built-in units <zabudować #||(noun)
prognoza 5 forecast, prediction
konsola 79 games console; control panel
Gruzja 2 Georgia (the country)
od-|po-|czyn|-ek 23 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 37 hobby
Brytyj|-czyk 16 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 2 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 56 yard, courtyard <podwórze ~DIM:fn
tort 8 layer cake, birthday cake
naz|-ista 41 Nazi <nazizm ~INTL:ista
twór|-czy 21 creative <twórca #|(adjective)
jasn|-ość 9 brightness, clarity <jasny ~SFX:osc
konsult|-acja 2 consultation <konsultować ~INTL:cja
męczen|-nik 16 martyr <męczyć ~SFX:nik
u-|świadom|-ić 44 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 27 dictatorship <dyktator #|-ure
gwałt|-owny 6 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 81 to fall ill (with: na) <chorować =chorować #starting
absurd 30 absurdity, nonsense
od-|mow|-a 93 refusal <odmówić ~NOM:zero
szacować 12 to estimate, to value =oszacować
prawidłowy 40 correct, proper
obserw|-ator 29 observer <obserwować #|one who
u-|względn|-iać 7 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf #||keep …ing
Wenezuela 2 Venezuela
beka 22 (slang) a laugh, something hilarious
sojusz|-nik 16 ally <sojusz ~SFX:nik
tłuszcz 61 fat, grease <tłusty
pułapka 1 trap, snare
gol|-ić 313 to shave <goły =ogolić ~VRB:ić
wyzwol|-enie 3 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 89 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 102 patriot
po-|zdrow|-ienie 3 greeting, regards <pozdrowić ~NOM:vn
żaba 5 frog
narc|-iar|-ski 11 ski, skiing <narciarz ~ADJ:ski
kawał 38 large piece; joke
Emma 5 a woman’s name
rajd 30 rally; group hike, trek; raid
po-|wiad|-om|-ienie 3 notification <powiadomić ~NOM:vn
kier|-ownica 24 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 8 dawn, daybreak
deputowany 169 deputy, member of parliament (abroad)
cesarz 36 emperor
komend|-ant 43 commander, chief (of police) <komenda #|one who
disco 37 disco (the music)
zoo 37 zoo
osiedlać 17 (się) to settle <osiedlić =osiedlić
spierdalać 28 (spierdalaj!) fuck off! (vulgar)
holender|-ski 11 Dutch <Holender ~ADJ:ski
s-|króc|-ić 59 to shorten, to cut short <krótki =skracać ~VRB:ić #make
rzec 825 to say (literary)
po-|minąć 96 to leave out, to omit, to pass over <minąć =pomijać #over
generować 12 to generate, to produce =wygenerować
kura 27 hen
do-|wódz|-two 15 command; headquarters <dowódca ~SFX:stwo
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 2 captivity <wola ~ADJ:neg
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
dyspozy|-cja 2 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 1 kidney; bumbag
automat 8 vending machine, automatic machine
taksówka 1 taxi
kora 27 bark (of a tree); cortex
członkow|-ski 11 member (as in member state) <członek ~ADJ:ski
mont|-aż 84 assembly, fitting; (film) editing <montować #|-age
kres 4 end, limit
Palestyna 5 Palestine
nie-|pokój 708 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
po-|da|-t|-nik 16 taxpayer <podatek ~SFX:nik
naczel|-nik 16 head, chief (of an office) <naczelny ~SFX:nik
Turek 908 Turk <Turcja
piosen|-k|-ar|-ka 1 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 32 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 834 satellite
motocykl 141 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 33 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 1028 iron <żelazo ~ADJ:ny
debiut 8 debut
czc|-ić 548 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 8 export, exports
android 499 android (robot); Android (phone system)
Helena 5 a woman’s name
przy-|rod|-niczy 21 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 64 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 2 liking, fondness; sweetheart
motor 26 motorbike; motor, engine
czoł|-ówka 1 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
pita 19 pitta bread
charakteryst|-yka 22 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
od-|woł|-ywać 69 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetl|-ać 7 to display, to show, to project <wyświetlić =wyświetlić ~ASP:ipf #||keep …ing
Julian 58 a man’s name
wy-|skoczyć 110 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
zwierzyć 110 (się) to confide (in somebody) =zwierzać
za-|przeczać 17 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 60 plate
kropla 317 drop (of liquid)
Bielsko 63 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 9 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 6 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 59 to lose <tracić =tracić #away
skrzynia 170 chest, crate; gearbox
Peru 37 Peru
mysz 363 mouse
Budapeszt 8 Budapest
wy-|różn|-ić 39 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
rezerwat 8 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
garść 9 handful; cupped hand
po-|traw|-a 5 dish (food) <trawić #(faded)|digest
naiwny 6 naive
u-|czc|-ić 438 to honour, to celebrate <czcić =czcić ~ASP:pf
przy-|wieźć 272 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 8 foundation (of a building), basis
klan 4 clan
od-|rzuc|-enie 3 rejection <odrzucić ~NOM:vn
na-|kręcić 59 to shoot (a film); to wind up (a clock) <kręcić =nakręcać #onto
powódź 320 flood
pech 221 bad luck
specj|-aln|-ość 9 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 7 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
nasienie 703 seed; semen
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
garaż 84 garage
merytoryczny 0 substantive, concerning the content
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
miano 15 name, title (formal)
poznań|-ski 11 of Poznań <Poznań ~ADJ:ski
postulat 8 demand, proposal
walizka 1 suitcase
ster|-owa|-nie 3 control <sterować ~NOM:vn
dowcip 4 joke; wit
stereotyp 4 stereotype
nie-|zależ|-n|-ość 9 independence <niezależny ~SFX:osc
budow|-la 2 building, structure <budować #|(noun)
sąd|-ownictwo 15 judiciary, the courts <sądowy ~SFX:stwo
gośc|-ić 603 to host, to entertain; to be a guest <gość =ugościć #|(verb)
tutej|-szy 138 local, from here <tutaj #|of …
nakład 30 print run; (plural) expenditure <nakładać
internauta 102 internet user <internet
wy-|starczać 106 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
partner|-ski 11 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
za-|prze-|sta|-ć 490 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 6 damn, bloody <cholera ~ADJ:ny
trumna 199 coffin
chór 26 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 58 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 19 a woman’s name
fantasy 310 fantasy (as a genre)
beton 4 concrete
o-|świadcz|-yć 275 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
s-|twarzać 7 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 915 to see, to catch sight of
sanktuarium 51 shrine, sanctuary
Angl|-ik 16 an Englishman <Anglia ~SFX:inhab
płonąć 442 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 76 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 94 to defend <bronić =bronić ~ASP:pf
skoczyć 110 to jump, to leap; to pop out (to a shop) =skakać
gór|-nicz|-y 21 mining-, miners’ <górnik
reputacja 2 reputation
wy-|świetl|-ić 441 to display, to show, to project <światło =wyświetlać #out||(verb)
śn|-ić 258 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
zapłat|-a 19 payment <zapłacić
prowok|-acja 2 provocation; set-up, sting <prowokować ~INTL:cja
realia 324 realities, real conditions
nie-|obecn|-ość 9 absence <nieobecny ~SFX:osc
hołd 30 homage, tribute
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 3 setting <ustawić ~NOM:vn
market 8 supermarket, large store
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 7 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
słoń 407 elephant
ilustr|-acja 2 illustration <ilustrować ~INTL:cja
smartfon 148 smartphone
nominować 86 to nominate
do-|nies|-ienie 3 report <donieść ~NOM:vn
kit 8 putty; rubbish, lies (informal)
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
inżynier|-ia 2 engineering <inżynier #|(noun)
innowacja 2 innovation
nudz|-ić 321 to bore; (się) to be bored <nuda =znudzić #|(verb)
czar|-ownic|-a 24 witch <czarownik
tęcza 24 rainbow
brygada 34 brigade, squad, team
od-|dziel|-ny 0 separate <oddzielić ~ADJ:ny
energet|-yka 22 power industry, energy sector <energia ~INTL:yka
prześladowa|-nie 3 persecution <prześladować ~NOM:vn
pilny 6 urgent; diligent, hard-working
ląd 30 land (not sea)
wy-|kres 4 graph, chart, diagram <wykreślić ~NOM:zero
mieszkani|-owy 0 housing <mieszkanie ~ADJ:owy
Zakopane 983 Zakopane (a town in the Tatras)
na-|woł|-ywać 434 to call (for: do), urge <wołać ~ASP:ipf #onto
szczur 140 rat
przy-|pomn|-ienie 3 reminder <przypomnieć ~NOM:vn
hipokryzja 2 hypocrisy
współ-|czu|-cie 33 compassion, sympathy <współczuć ~NOM:vn
imponować 153 to impress =zaimponować
rozległy 143 extensive, vast, wide-ranging
Auschwitz 61 Auschwitz (the Nazi German camp)
za-|przeczyć 14 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 424 model, pattern, standard <wzór #|(noun)
opol|-ski 11 of Opole (a city and province) <Opole ~ADJ:ski
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|wał 38 heart attack <zawalić ~NOM:zero
po-|sł|-anka 1 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 2 residence, mansion <rezydować ~INTL:cja
kijow|-ski 11 of Kyiv <Kijów ~ADJ:ski
wagon 4 (railway) carriage, wagon
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
płyt|-ka 1 tile, small plate <płyta ~DIM:fn #slab
po-|gonić 255 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 8 district
karet|-ka 1 ambulance <kareta ~DIM:fn
terror 26 terror
po-|z-|o-|sta|-ł|-ość 9 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 14 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 75 little son, sonny <syn ~DIM:m
detektyw 53 detective
oszczędzać 7 to save, to economise; to spare <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 11 racist <rasista ~ADJ:ski
wy-|start|-ować 81 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 18 Płock (a city in Poland)
semestr 26 semester, term
naz|-ist|-owski 11 Nazi <nazista ~ADJ:ski
pisowski 11 of PiS (the Law and Justice party)
trzęs|-ienie 3 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 3 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 27 hairstyle, haircut
projekt|-ant 43 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 7 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 9 payment <płatny ~SFX:osc
u-|zysk|-iwać 111 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 77 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 3 concentration (of a substance)
satysfakcja 2 satisfaction
o-|chron|-iarz 36 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 110 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 945 grandson, grandchild
przy-|czyn|-iać 17 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf #||keep …ing
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
szy|-dł|-o 114 awl (a pointed tool for making holes) <szyć #sew|tool
posterunek 23 police station; post (of a guard)
ambit|-ny 6 ambitious <ambicja ~ADJ:ny
kontuzja 2 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 6 absurd, ridiculous <absurd ~INTL:alny
petycja 2 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
medium 51 medium (of communication); psychic
piechota 19 infantry
parametr 26 parameter
roz-|walić 49 to wreck, to smash, to knock down (informal); (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 6 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 1 duck
gotow|-ość 9 readiness, willingness <gotowy ~SFX:osc
bakteria 2 bacterium, (plural) bacteria
wkurzyć 14 to annoy, to wind up (informal) =wkurzać
prze-|bud|-owa 93 rebuilding, reconstruction, conversion <przebudować #||(noun)
urzęd|-owy 0 official <urząd ~ADJ:owy
Gliwice 176 Gliwice (a city)
Petersburg 18 St Petersburg
zgadnąć 333 to guess =zgadywać
blizna 113 scar
do-|finans|-owa|-nie 3 subsidy, funding <dofinansować ~NOM:vn
biografia 2 biography
transform|-acja 2 transformation <transformować ~INTL:cja
saudyjski 11 Saudi, Saudi Arabian
feminist|-ka 1 feminist (a woman) <feminista ~SFX:fem
ewangelia 2 gospel
materia 2 matter, substance
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
pieprz 84 pepper (the spice)
algorytm 4 algorithm
reporter 29 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 59 to encourage <chęć =zachęcać #starting||(verb)
wypierdalać 28 (wypierdalaj!) get the fuck out! (vulgar)
sarkazm 4 sarcasm
obszerny 6 extensive, spacious
urok 13 charm; spell
czuwać 17 to keep watch (over: nad), to stay awake
Arabia 2 Arabia
gęba 589 (informal) mouth, mug
srać 17 to shit (vulgar)
ciotka 1 aunt
jedn|-o-|lit|-y 65 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 9 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 6 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
żelazo 15 iron
ciekaw|-ić 534 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 27 digit, figure
Islandia 2 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 8 horizon
czaszka 1 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
za-|skak|-ujący 21 surprising <zaskakiwać ~PART:acy
Lwów 228 Lviv
wiary|god|-n|-ość 9 credibility, reliability <wiarygodny ~SFX:osc
helikopter 50 helicopter
dekor|-acja 2 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 109 fatty, greasy, fat
wrog|-i 220 hostile, enemy <wróg
nad-|u-|ży|-cie 33 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 54 football
pomoc|-nik 16 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 88 pretext, excuse
weteran 53 veteran
ciast|-eczko 56 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
seks|-owny 6 sexy <seks ~ADJ:ny
jawić 406 (się) to appear (as)
perfumy 83 perfume
rezygnować 129 to give up, to resign (from: z) =zrezygnować
policzek 771 cheek; slap in the face
melodia 2 melody, tune
prostytutka 1 prostitute
bra|-ctwo 15 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 22 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 27 candidacy, nomination <kandydat #|-ure
bud|-ka 1 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 2 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 9 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 19 a woman’s name
pedofil 375 paedophile
wz-|mac|-n|-iać 7 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 62 rabbit <król #|little
organ|-iczny 0 organic <organ ~INTL:yczny
wy-|walić 49 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
za-|mieszczać 35 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 11 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 120 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 382 grain, seed, bean
do-|kończ|-yć 14 to finish, to complete <kończyć =dokańczać #to the end
Patryk 187 a man’s name
maraton 4 marathon
zrozumia|-ły 128 understandable, clear <zrozumieć #|…-ed
Nina 5 a woman’s name
epidemia 2 epidemic
pająk 62 spider
duet 8 duet, duo
wy-|musić 97 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 199 fine (penalty)
Hollywood 404 Hollywood
Węgier 928 Hungarian (a man)
pasmo 742 band, strand; (mountain) range; series
zalec|-enie 3 recommendation <zalecić ~NOM:vn
upał 38 heat, hot weather
o-|płacić 59 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 119 to infect; (się) to catch (an illness) =zarażać
brąz 4 brown (the colour); bronze
grypa 5 flu, influenza
luź|-ny 6 loose; relaxed, casual <luz ~ADJ:ny
tortura 27 torture
koment|-ator 29 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 21 legal, law (studies, firm) <prawnik #law
kostium 4 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
Agata 19 a woman’s name
adapt|-acja 2 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 16 Japanese man <Japonia ~SFX:inhab
ołtarz 60 altar
u-|chwalić 49 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 36 volunteer
pis|-ar|-ka 1 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 3 idea, notion <wyobrazić ~NOM:vn
suknia 870 gown, (long) dress
szyszka 1 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 26 charm, spell; (plural) magic
racjonalny 6 rational, reasonable
mgła 297 fog, mist
plastik 13 plastic
rad|-os|-ny 150 joyful, cheerful, happy <radość ~ADJ:ny
oszust 737 cheat, fraudster, con man
bluza 5 sweatshirt, hoodie
na-|ruszać 7 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 3 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 3 claim <rościć ~NOM:vn
na-|głów|-ek 20 headline, heading <głowa #on||thing
pysk 18 muzzle, snout; mouth, face (rude)
klasyk 292 classic author; a classic (film, book)
współ-|czyn|-nik 18 coefficient, factor, rate <czynnik
owad 311 insect
chirurg 190 surgeon
pięćdziesiąt 226 fifty
rondo 284 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 5 cabin, cubicle, booth
dzielny 6 brave, courageous
zdradzać 7 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 2 explosion <eksplodować ~INTL:cja
prze-|twarzać 7 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 46 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 15 blessing <błogosławić ~SFX:stwo
rytuał 38 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszcz|-ać 7 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf #||keep …ing
cegła 297 brick
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 6 fashionable, trendy <moda ~ADJ:ny
umiarkowany 918 moderate, temperate <umiar
kocioł 644 boiler, cauldron
zdrój 98 spring, spa (in names: Busko-Zdrój)
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
śmiet|-nik 18 rubbish bin, dustbin; dump <śmieć ~SFX:nik
młot 149 sledgehammer
wy-|klucz|-ać 7 to exclude, to rule out <wykluczyć =wykluczyć ~ASP:ipf #||keep …ing
walentynki 125 Valentine’s Day
uroczysty 109 solemn, ceremonial, festive
apartament 8 luxury flat; (hotel) suite
migr|-acja 2 migration <migrować ~INTL:cja
mini|-ony 45 past, last, bygone <minąć ~PART:ny
dziewica 24 virgin
wy-|twór|-nia 31 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 29 instructor <instruować #|one who
rebeli|-ant 43 rebel, insurgent <rebelia #|one who
kibel 178 toilet, bog (informal)
pan|-owa|-nie 3 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 11 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 94 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 248 bonus
decyd|-ujący 21 decisive, crucial <decydować ~PART:acy
mnich 298 monk
na-|pędzać 7 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 7 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 3 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
Tarnów 228 Tarnów (a city)
plama 5 stain, spot
gołąb 601 pigeon, dove
benzyna 5 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 140 mosquito
brzm|-ienie 3 sound, tone; wording <brzmieć ~NOM:vn
wódz 947 chief, leader, commander
za-|ufać 285 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
na-|lot 8 air raid, (police) raid; coating <lot
korekta 19 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 305 to allow, to permit (mostly: dozwolony) =dozwalać
ciążyć 372 to weigh (on: na)
za-|jś|-cie 33 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 966 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 69 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 297 needle
Pakistan 4 Pakistan
zjadać 7 to eat, to eat up <zjeść =zjeść
za-|palić 49 to light, to switch on; to have a smoke <palić =zapalać #starting|burn
za-|chwyc|-ony 45 delighted, thrilled <zachwycić ~PART:ny
dąż|-enie 3 striving, pursuit <dążyć ~NOM:vn
wampir 921 vampire
Czech 298 a Czech
elektronika 22 electronics
rob|-ot|-nicz|-y 21 workers’, working-class, labour <robotnik
spot 8 advert, (TV or radio) spot
czynsz 61 rent
do-|gadać 32 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 53 archbishop <biskup
kompania 2 company (of soldiers or friends)
sufit 8 ceiling
obojętny 6 indifferent; neutral
witamina 5 vitamin
s-|przeciw|-iać 17 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf #||keep …ing
o-|mijać 7 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 93 extension, expansion, development <rozbudować #||(noun)
bestia 2 beast, monster
szerz|-yć 71 to spread, to propagate <szeroki ~VRB:ić
rozmaity 118 various, all sorts of
dam|-ski 11 women’s, ladies’ <dama ~ADJ:ski
frytka 1 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 3 addiction <uzależnić ~NOM:vn
po-|pyt 8 demand (for: na) <popytać ~NOM:zero
Sopot 8 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 78 to let in, to admit <puścić =wpuszczać #in
amator 29 amateur; lover, fan (of something)
frajer 29 sucker, mug (someone gullible)
nie-|równ|-ość 9 inequality; unevenness <nierówny ~SFX:osc
Asia 211 a woman’s name (short for Joanna)
represja 2 repression, reprisal
kul|-ka 1 small ball, bullet <kula ~DIM:fn
po-|chować 32 to bury; to hide away <chować =chować #done
detal 54 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 12 to register, to record <rejestr =zarejestrować ~VRB:ować
marihuana 5 marijuana, cannabis
po-|służ|-yć 275 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 3 property, possessions <mieć ~NOM:vn
komplet 8 set, full set; full house
wz-|budzać 7 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
ob-|licz|-enie 3 calculation <obliczyć ~NOM:vn
Floryda 34 Florida
wy-|nalaz|-ek 23 invention <wynaleźć ~NOM:ek
po-|liczyć 14 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 103 a man’s name
ob-|win|-iać 7 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf #||keep …ing
nacjonalizm 4 nationalism
świec|-a 24 candle <świecić
u-|ży|-tk|-owa|-nie 3 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 2 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 511 pale
bańka 503 bubble; (informal) a million
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
inter-|akcj|-a 2 interaction <akcja #between
len|-iwy 40 lazy <leń #|(adjective)
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
szum 4 noise, hum; hype
podium 51 podium, platform
granat 8 grenade; navy blue; pomegranate
dyplomacja 2 diplomacy
po-|siad|-acz 36 owner, holder <posiadać ~SFX:agent
rejon|-owy 0 district, local <rejon ~ADJ:owy
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 43 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 5 a woman’s name
Teresa 5 a woman’s name
wice-|minister 287 deputy minister <minister #deputy
arka 1 ark (as in Noah’s ark)
argentyń|-ski 11 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 72 clothing (formal) <odziać #|dress|(noun)
pącz|-ek 20 doughnut; bud (of a flower) <pąk ~DIM:m
diament 8 diamond
po-|zysk|-iwać 111 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 11 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 44 to condemn =potępiać
narząd 30 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 2 faction, group (within a party)
tenis 148 tennis
przysługiwać 810 to be due (to), to be someone’s right
o-|grodz|-enie 3 fence <ogrodzić ~NOM:vn
sałat|-ka 1 salad <sałata ~DIM:fn
bluz|-ka 1 blouse, top <bluza ~DIM:fn
ewaku|-acja 2 evacuation <ewakuować ~INTL:cja
elektorat 8 electorate, voters
pęknąć 239 to burst, to crack, to split =pękać
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 1 female cat <kot ~SFX:fem
orzech 171 nut
kompromis 4 compromise
biznesmen 53 businessman <biznes
s-|chron|-ienie 3 shelter, refuge <schronić ~NOM:vn
resort 8 ministry, government department
z-|nudz|-ić 52 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 5 diagnosis
ucz|-en|-nica 24 pupil, student (a girl) <uczeń #||woman
ogród|-ek 20 small garden; beer garden <ogród ~DIM:m
Wiedeń 935 Vienna
kaplica 24 chapel
ze-|jś|-cie 33 descent, way down <zejść ~NOM:vn
prześladować 12 to persecute, to harass, to haunt
dzwon|-ek 20 bell, doorbell; ring <dzwon ~DIM:m
komunia 2 communion (in church)
płot 8 fence
czepiać 25 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 3 farewell <pożegnać ~NOM:vn
partner|-ka 1 partner (a woman) <partner ~SFX:fem
wz-|budzić 52 to arouse, to inspire, to cause <budzić =wzbudzać #up
zapobiegać 17 to prevent <zapobiec =zapobiec
Sydney 37 Sydney
gęsty 109 dense, thick (of soup, fog or hair)
pompa 5 pump; pomp
skłon|-n|-ość 9 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 7 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 9 estate, property <posiadać
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 9 resistance, immunity <odporny ~SFX:osc
z-|walniać 7 to slow down; to sack; to release, to free <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 67 ram; (informal) idiot
kark 13 back of the neck, nape
wy-|przedz|-ić 52 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 14 to cure, to heal <leczyć =leczyć ~ASP:pf
syryj|-ski 11 Syrian <Syria ~ADJ:ski
prorok 16 prophet
szał 38 frenzy, rage, craze
emigr|-ant 43 emigrant <emigrować #|one who
demokrat|-a 102 democrat <demokracja
prze-|mieszcz|-ać 7 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf #||keep …ing
modyfik|-acja 2 modification <modyfikować ~INTL:cja
gonić 215 to chase, to run after
orbita 19 orbit
Mazury 83 Masuria (the lake region)
miedź 316 copper
browar 521 brewery; (slang) beer
skraj 61 edge, brink, verge
katar 26 runny nose, head cold
komisariat 8 police station <komisarz
gram 64 gram
s-|po-|żywać 7 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
reduk|-cja 2 reduction, cut <redukować ~INTL:cja
Krym 4 Crimea
za-|miesz|-ki 125 riots <zamieszać #all over|mix
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
drink 62 (alcoholic) drink, cocktail
durny 6 (informal) stupid, dumb
smog 13 smog
szmata 19 rag, cloth
Grek 16 Greek (a man) <Grecja
po-|cał|-ować 81 to kiss <całować =całować ~ASP:pf
cząst|-ka 1 particle, small part <część ~DIM:fn
saga 48 saga
garnitur 26 suit (for a man)
kiełbasa 5 sausage
płód 70 foetus
prefer|-encja 2 preference <preferować ~INTL:cja
kopa 5 heap, pile; sixty (an old measure)
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 1 emptiness, void <pusty #|thing
rektor 29 rector, vice-chancellor (of a university)
s-|palać 7 to burn, to burn up (fuel, calories) <spalić =spalić ~ASP:ipf #down|burn
kasyno 15 casino
pretensja 2 grievance, resentment; claim
bilans 186 balance, balance sheet; overall result
jelito 134 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 52 to reward, give a prize to =nagradzać
zazdros|-ny 150 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 9 ease, facility <łatwy ~SFX:osc
tygrys 67 tiger
ostrożn|-ość 9 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 73 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
prze-|kształc|-ić 59 to transform, to convert, to turn (into: w) <kształt =przekształcać #over again||(verb)
małżonek 75 husband, spouse (formal)
Maroko 63 Morocco
win|-ić 938 to blame <wina #|(verb)
wy-|marzyć 181 to dream of, to dream up <marzyć #out
wy-|głos|-ić 97 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 9 depth <głęboki ~SFX:osc
inflacja 2 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 30 episode, incident; bit part
Igor 126 a man’s name
za-|decydować 244 to decide, to determine <decydować =decydować #done
proporcja 2 proportion, ratio
infekcja 2 infection
fortuna 5 fortune
szef|-owa 155 boss (a woman) <szef ~SFX:fem
grzeczny 6 polite, well-behaved
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
Georgia 2 Georgia (the US state)
ham|-ulec 229 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
naklej|-ka 1 sticker <nakleić ~NOM:ek
przedsiębiorcz|-ość 9 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 5 curtain, screen, cover <zasłonić
pył 38 dust, powder
małżeń|-ski 11 marital, marriage <małżeństwo ~ADJ:ski
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
wałęsać 106 (się) to roam about, to loiter (informal)
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
guzik 18 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 2 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 18 sensor, detector <czuć ~SFX:nik
żon|-aty 65 married (of a man) <żona ~ADJ:aty #wife|having …
fascyn|-ujący 21 fascinating <fascynować ~PART:acy
bagno 247 swamp, marsh; mess
od-|palić 49 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 116 core; (spinal) cord; root (of a word)
rejs 4 cruise, voyage; (scheduled) flight
manewr 26 manoeuvre
pirat 43 pirate
wice-|prezes 53 vice-president, deputy chairman <prezes #deputy
osob|-nik 292 individual, specimen <osobny ~SFX:nik
komuna 5 communist regime (informal); commune
wierzch 73 top, upper side
klauzula 79 clause (in a contract)
pokrój 449 kind, sort, ilk (of person)
lipa 5 lime tree; (slang) fake, dud
retoryka 22 rhetoric
menu 37 menu
po-|gotowi|-e 68 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 5 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 3 influence, interaction <oddziaływać ~NOM:vn
zderz|-enie 3 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 3 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 31 cooperative, housing cooperative
sługa 849 servant
zgad|-ywać 174 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 5 curse <kląć
zapobiega|-nie 3 prevention <zapobiegać ~NOM:vn
lokat|-a 19 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 15 painting (the art) <malarz ~SFX:stwo
piosen|-k|-arz 36 singer <piosenka ~SFX:arz
domin|-acja 2 domination, dominance <dominować ~INTL:cja
Walia 2 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
czterdzieści 378 forty
z-|marn|-ować 10 to waste, to squander <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 2 confrontation <konfrontować ~INTL:cja
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
ekstremalny 0 extreme
efekt|-ywn|-ość 9 effectiveness, efficiency <efektywny ~SFX:osc #|of …
procesor 50 processor (in a computer)
niniejszy 138 this, the present (in documents)
od-|zywać 25 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
wytyczna 209 guideline
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
irytować 153 to irritate; (się) to get annoyed =zirytować
obiekt|-ywny 6 objective <obiekt ~INTL:alny
za-|walić 49 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 14 to entrust <wierzyć =powierzać #over
przy-|rost 88 increase, growth <przyrosnąć ~NOM:zero
moduł 38 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 8 cabaret, comedy show
beczka 1 barrel, cask
po-|kochać 32 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 9 stability <stabilny ~SFX:osc
izol|-acja 2 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
gar 50 big pot; (gary, informal) the washing-up <garnek
szczep|-ienie 3 vaccination <szczepić ~NOM:vn
kanadyj|-ski 11 Canadian <Kanada ~ADJ:ski
fort 8 fort
deficyt 8 deficit, shortage
strzec 868 to guard, to protect; (się) to beware (of)
ląd|-ować 46 to land <ląd =wylądować ~VRB:ować
nie-|przy-|jem|-ny 0 unpleasant <przyjemny ~ADJ:neg
czekolad|-owy 0 chocolate (as in chocolate cake) <czekolada ~ADJ:owy
ś-|ciek 13 drain, sewer; sewage (in the plural) <ściekać ~NOM:zero
pożyczyć 14 to lend; to borrow (from: od) =pożyczać
zaszczyt 8 honour, privilege
za-|rządz|-enie 3 order, ordinance <zarządzić ~NOM:vn
Indonezja 2 Indonesia
jazz 4 jazz
ekologia 2 ecology, environmentalism
ob-|niżać 7 to lower, reduce <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 16 predecessor <poprzedni ~SFX:nik
koza 249 goat
z-|mieścić 456 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 160 nucleus, core; testicle
u-|przedz|-enie 3 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 8 mosque
s-|po-|ży|-cie 33 consumption <spożyć ~NOM:vn
hejt 8 online hate, abuse
słowiań|-ski 11 Slavic, Slavonic <Słowianin ~ADJ:ski
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
o-|grzewa|-nie 3 heating <ogrzewać ~NOM:vn
wariat 43 madman, lunatic
po-|stanawiać 89 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
palma 5 palm tree
Pacyfik 13 the Pacific
rudy 411 ginger, red-haired, reddish-brown
import 8 import, imports
uniwersyte|-cki 11 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 15 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 2 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 2 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 215 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 11 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 1 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 41 socialist <socjalizm ~INTL:ista #social
ignorancja 2 ignorance
rów 821 ditch
ekstra-|klas|-a 5 top division, premier league (in sport) <klasa #extra
zmaga|-nie 3 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 17 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 34 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 140 dinosaur
wdzięcz|-n|-ość 9 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 7 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
chłod|-ny 6 cool, chilly <chłód ~ADJ:ny
patron 53 patron, patron saint
przyzwoity 118 decent, respectable
wy-|tworzyć 207 to produce, to make, to generate <tworzyć =wytwarzać #out
burdel 54 brothel (vulgar); a complete mess (vulgar)
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
dziw|-o 15 wonder, marvel; (o dziwo) strangely enough <dziw
ate|-ista 41 atheist <ateizm ~INTL:ista
nędza 24 poverty, misery
poszkodowany 0 injured, harmed; (the) victim <szkoda
buda 34 shed, kennel; (informal) school
od-|now|-ić 182 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
gapić 263 (się) to stare, to gape (at: na)
wy-|pad 30 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
jury 37 jury (of a contest)
od-|sunąć 96 to move away, to push aside <sunąć =odsuwać #away
aukcja 2 auction
błękit|-ny 6 sky-blue, light blue <błękit ~ADJ:ny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 2 Macedonia
płomień 116 flame
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 3 explanation <wytłumaczyć ~NOM:vn
koncentrować 129 to focus; (się) to concentrate (on: na) =skoncentrować
Abraham 58 Abraham (in the Bible); a man’s name
Filipiny 83 the Philippines
wrak 13 wreck
pół|finał 38 semi-final <finał ~CMP:compound #half|final
nie-|podleg|-ły 47 independent, sovereign <podległy ~ADJ:neg
koncert|-owy 0 concert- <koncert ~ADJ:owy
tępy 40 blunt; dull; dim, stupid
reżyser|-ia 2 directing, direction (of a film) <reżyser #|(noun)
s-|pód 70 bottom, underside <pod #from|under
cover 26 cover (version of a song)
po-|żądać 35 to desire, to lust after, to covet <żądać #(faded)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 381 demo (recording or version)
konsult|-ant 43 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 47 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 68 coalfield, mining region, basin
w-|cisnąć 180 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 6 susceptible, prone (to: na)
z-|u-|ży|-cie 33 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
szczątki 330 remains, wreckage
u-|rządz|-ić 52 to furnish, to arrange, to organise <rządzić =urządzać #into shape|order|(verb)
ochot|-nik 16 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
w-|kurw|-ić 941 to piss off, to make furious (vulgar) <kurwa =wkurwiać #into||(verb)
jedenaście 163 eleven
Danka 1 a woman’s name (short for Danuta)
na-|stęp|-stwo 15 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 182 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 25 to click =kliknąć
pieróg 750 filled dumpling (as in pierogi)
Bartosz 103 a man’s name
grup|-ka 1 small group <grupa ~DIM:fn
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
porcja 2 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 15 aviation; air force <lotnik ~SFX:stwo
bułka 1 bread roll
po-|gard|-a 34 contempt, scorn <pogardzić ~NOM:zero
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
gładki 162 smooth, even; plain (unpatterned)
patologia 2 pathology; (social) dysfunction
skutk|-ować 153 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 5 directive
trop 4 trail, track; clue, lead
prosz|-ek 23 powder <proch ~DIM:m
doświadcz|-ony 385 experienced <doświadczyć ~PART:ny
rozproszyć 14 to scatter, to disperse; to distract =rozpraszać
diecezja 2 diocese
cesar|-ski 11 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 3 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 83 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 3 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 11 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 163 fifteen
prze-|wóz 202 transport, carriage <przewieźć ~NOM:zero
dzwon 4 bell (big)
prze-|sunąć 96 to move, to shift; to postpone <sunąć =przesuwać #across
kurczyć 123 to shrink something; (się) to shrink =skurczyć
Tatry 83 the Tatra Mountains, the Tatras
szkic 61 sketch, draft, outline
po-|sprzątać 32 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 27 invoice; texture
kusić 223 to tempt =skusić
glina 5 clay; cop (slang)
do-|stęp|-n|-ość 9 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus <koncentrować =koncentrować ~ASP:pf
doktryna 5 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 83 visit, visiting <odwiedzić #|(noun)
mocz 84 urine
roz-|czar|-owa|-nie 3 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 41 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 113 plane, surface; level <płaski
białorus|-ki 11 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 44 to marry, to wed <ślub =poślubiać #done||(verb)
baron 504 baron
hall 54 hall, lobby
pielgrzym|-ka 1 pilgrimage <pielgrzym #|(activity)
chudy 368 thin; lean, low-fat
Konrad 195 a man’s name
getto 134 ghetto
sowa 93 owl
Gorzów 228 Gorzów (a city)
lektor 29 voice-over reader; language teacher
po-|malować 10 to paint <malować =malować #done
żółw 1030 tortoise, turtle
piramida 34 pyramid
prze-|woź|-nik 16 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 3 indication <wskazać ~NOM:vn
prze-|dłuż|-yć 14 to extend, to prolong, to lengthen <długi =przedłużać ~VRB:ić #past
gośc|-in|-ny 6 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 3 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
po-|zwać 130 to sue, to take to court <zwać =pozywać #done
cech|-ować 46 to characterise, to mark <cecha ~VRB:ować
powol|-ny 6 slow <powoli ~ADJ:ny
gadżet 8 gadget
wy-|palić 49 to burn out; to smoke; to fire (a gun) <palić =wypalać #|burn
gór|-ka 1 hill, hump <góra ~DIM:fn
wid|-n|-ieć 423 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 15 vocabulary <słowo ~SFX:stwo
trybuna 5 stand, platform
okrąg 415 circle (the line)
Singapur 26 Singapore
ziomek 222 mate, buddy (informal)
sprzecz|-n|-ość 9 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
deser 26 dessert
wędr|-ówka 1 hike, trek, wandering <wędrować #|(activity)
przy-|witać 32 to welcome, to greet; (się) to say hello <witać =witać #arriving
słup 64 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
bon 4 voucher
premia 2 bonus (extra pay)
higiena 5 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
golf 67 golf
jacht 8 yacht
zastęp|-czy 21 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 9 fist
członk|-ostwo 15 membership <członek ~SFX:stwo
statut 8 charter, articles of association
po-|żegn|-ać 32 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
sweter 189 jumper, sweater
fajka 1 pipe (for smoking); (informal) cigarette
placek 20 flat cake, pancake
odporny 6 resistant, immune (to: na)
rozpowszechnić 39 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 1 thin pipe, tube; straw <rura ~DIM:fn
u-|praw|-n|-ić 39 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
pastor 353 pastor, minister (of a church)
kozak 18 boot (high)
spam 4 spam (junk email)
Szkocja 2 Scotland
dusić 223 to strangle; to stew; (się) to choke =udusić
u-|nie-|moż|-liw|-iać 17 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
korespond|-encja 2 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 2 consumption <konsumować ~INTL:cja
patriarcha 743 patriarch
Armenia 2 Armenia
s-|kojarz|-enie 3 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 73 dust; gunpowder
ojcz|-ysty 80 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 3 food, nourishment <żywić ~NOM:vn #(faded)
hak 18 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
gówni|-any 0 shitty, crap (vulgar) <gówno #|(adjective)
motyl 264 butterfly
za-|sił|-ek 23 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 485 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 77 shortage, deficiency
za-|gub|-ić 44 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 9 importance; validity <ważny ~SFX:osc
w-|liczać 35 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 148 drone
dyktator 29 dictator
szachy 74 chess
o-|świetl|-enie 3 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 388 wire; knitting needle
mazur|-ski 11 of Masuria (the lake region) <Mazury ~ADJ:ski
przy-|spieszyć 14 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
zbrodn|-iarz 36 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 1 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 283 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 33 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 84 luggage, baggage
rozpacz 72 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 5 hypothesis
interpretować 12 to interpret =zinterpretować
skłonić 94 to induce, to prompt, to persuade =skłaniać
nie-|wol|-ni|-ctwo 15 slavery <niewolnik ~SFX:stwo
wuj 95 uncle
koc 179 blanket
tecz|-ka 1 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 6 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 26 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 6 expensive, costly <koszt ~ADJ:ny
komp 67 computer (informal) <komputer
sporządzić 52 to draw up, to prepare, to make =sporządzać
pluć 755 to spit =plunąć
legion 4 legion
za-|bez-|piecz|-ać 7 to protect, to secure, to safeguard <zabezpieczyć =zabezpieczyć ~ASP:ipf #|||keep …ing
komin 64 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 207 to recreate, to restore; to play back <tworzyć =odtwarzać #back
o-|burz|-yć 14 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
gigant 591 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 213 member (a woman) <członek ~SFX:fem
wice-|prezydent 43 vice-president; deputy mayor <prezydent #deputy
dekret 8 decree
gier|-ka 1 (little) game <gra ~DIM:fn
za-|żądać 285 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 14 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 61 lunch
spowiedź 177 confession (in church) <spowiadać
wiać 931 to blow (of the wind) =powiać
polować 129 to hunt (for: na) =upolować
apel|-ować 289 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 40 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 62 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
w-|nios|-k|-ować 129 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
słup|-ek 20 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliw|-iać 7 to justify, to excuse <usprawiedliwić =usprawiedliwić ~ASP:ipf #||keep …ing
wid|-ownia 31 audience; auditorium <widz ~SFX:place
po-|bór 77 conscription; collection (of tolls); intake <pobrać ~NOM:zero
pełn|-ia 31 fullness; full moon <pełny #full|(noun)
łysy 0 bald
dywizja 2 division (of an army)
guz 147 bump, lump, tumour
roz-|pad 30 break-up, disintegration, decay <rozpaść ~NOM:zero
remis 4 draw, tie (in sport)
Szwed 479 Swede <Szwecja
za-|dłuż|-enie 3 debt <zadłużyć ~NOM:vn
delta 19 delta (river mouth or Greek letter)
rumuń|-ski 11 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 2 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 2 immigration <imigrować ~INTL:cja
s-|krzywdzić 52 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 45 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 4 rubble, debris
komunikować 46 to communicate, to announce =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
sms 851 text message
Bośnia 31 Bosnia
gener|-ator 50 generator <generować #|thing that
wulkan 4 volcano
majtki 125 knickers, underpants
banknot 8 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
supermarket 8 supermarket
zlecić 59 to commission, to assign, to order (work) =zlecać
tweet|-ować 108 to tweet <tweet =zatweetować ~VRB:ować
za-|skak|-iwać 111 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
Rom 58 Rom (one of the Roma)
szkol|-ić 884 to train, to instruct <szkoła =wyszkolić #|(verb)
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 578 (rude) old man; beggar; grandfather
chwil|-ka 1 a moment, a second <chwila ~DIM:fn
hierarchia 2 hierarchy
Teksas 4 Texas
przysięg|-a 462 oath <przysięgać
skocz|-ek 75 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 129 to compete (with: z) <rywal ~VRB:ować
machać 17 to wave =machnąć
odsłonić 329 to uncover, to reveal, to unveil =odsłaniać
grant 8 grant (money for research)
atom 4 atom
w-|pływ|-owy 40 influential <wpływ ~ADJ:owy
odzwierciedlać 7 to reflect, to mirror <odzwierciedlić =odzwierciedlić
pion|-owy 0 vertical, upright <pion ~ADJ:owy
tarnow|-ski 11 of Tarnów <Tarnów ~ADJ:ski
minus 4 minus; drawback
krat|-ka 1 check (pattern), grid; grating <krata ~DIM:fn
fiolet|-owy 0 purple, violet <fiolet ~ADJ:owy
bez-|względ|-ny 6 ruthless; absolute <względny ~ADJ:neg
prom 4 ferry; (space) shuttle
błona 5 membrane, film
do-|chod|-owy 0 income (as in income tax); profitable <dochód ~ADJ:owy
inwestyc|-yjny 0 investment- <inwestycja ~INTL:yjny
jawny 6 open, public, not secret
cera 27 complexion, skin (of the face)
pod-|palić 49 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 157 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 2 trilogy
pszczoła 336 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 19 instalment
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 27 prefecture
sam|-o-|bój|-czy 21 suicidal, suicide <samobójca #|||(adjective)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 9 thickness <gruby ~SFX:osc
ryzyk|-owny 6 risky <ryzyko ~ADJ:ny
star|-ost|-a 863 district governor; class representative <stary #|-ness
swo|-isty 80 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 2 (electoral) law, (tax) code
gorzki 11 bitter
londyń|-ski 11 London, of London <Londyn ~ADJ:ski
sedno 15 heart (of the matter), crux, essence
brew 519 eyebrow
gacie 176 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 3 tiredness <zmęczyć ~NOM:vn
tanc|-erz 36 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 33 city centre <miasto #in the middle of
rzeź 316 slaughter, massacre
zakon|-nic|-a 24 nun <zakonnik
szwajcar|-ski 11 Swiss <Szwajcaria ~ADJ:ski
latarnia 31 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 2 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
szambo 15 cesspit, septic tank
pułk 13 regiment
za-|łatw|-iać 7 to arrange, to deal with, to sort out <załatwić =załatwić ~ASP:ipf #||keep …ing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 19 steelworks
wykroczenie 3 minor offence
z-|god|-n|-ość 9 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 48 a woman’s name
ekscytować 159 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 3 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 318 to bloom, flower; to flourish =zakwitnąć
Madagaskar 26 Madagascar
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
obe-|jś|-cie 33 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 11 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
Oskar 126 a man’s name
kurator 29 guardian, probation officer; curator
przy-|tulić 49 to hug, to cuddle, to hold close <tulić =przytulać #close
fenomen 4 phenomenon, marvel
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
profesjonal|-ista 41 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 3 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 11 a certain, one (before a name) <jaki #some
rzetelny 6 reliable, conscientious, honest
kreatyw|-n|-ość 9 creativity <kreatywny ~SFX:osc
do-|bór 77 selection, choice <dobrać ~NOM:zero
na-|ciskać 7 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 123 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 219 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 3 extension <przedłużyć ~NOM:vn
radar 26 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
u-|zupełn|-ienie 3 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 63 habitat, homestead ~SFX:isko #settle
Oświęcim 276 Oświęcim (site of the Auschwitz camp)
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 41 activist <aktywny ~INTL:ista
głow|-ica 24 warhead; head (of a machine) <głowa #|thing
na-|rażać 7 to expose (to: na), put at risk <narazić =narazić ~ASP:ipf #|strike
sztywny 6 stiff, rigid
ob-|raź|-liwy 40 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 857 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
komfort 8 comfort
cofać 17 to move back, to reverse; (się) to step back =cofnąć
kombinować 86 to scheme, to wangle; to combine =skombinować
nadzor|-czy 21 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 7 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 314 zombie
zdobić 999 to decorate, to adorn =ozdobić
zaraz|-a 5 plague, pestilence, epidemic <zarazić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 14 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 2 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 9 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 15 mining <górnik ~SFX:stwo
tango 63 tango
doświadczać 7 to experience, to undergo <doświadczyć =doświadczyć
biodro 160 hip
sztandar 26 banner, flag
parodia 2 parody
s-|kraść 472 to steal <kraść =kraść #off
za-|oszczędzić 52 to save (money, time) <oszczędzić =oszczędzać #for keeps
los|-owy 0 random, chance <los ~ADJ:owy #chance
dynam|-iczny 6 dynamic <dynamika ~INTL:yczny
pula 79 pool, pot (of money, prizes)
tablicz|-ka 1 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 21 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 3 taxation <opodatkować ~NOM:vn
Rita 19 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
syf 4 filth, a mess (slang, crude)
Mińsk 18 Minsk
obyczaj 61 custom, tradition; (plural) morals
kwadrat 8 square
segment 8 segment, section; wall unit
psychika 22 psyche, mind
sekta 19 sect, cult
po-|więk|-sz|-ać 7 to enlarge, to increase <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 187 sorcerer, wizard
Damian 58 a man’s name
celebryta 102 celebrity
sens|-owny 6 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 8 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 682 holder of a master’s degree
po-|ciągać 7 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 49 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 55 Saturday <sobota #|(adjective)
wspól|-nik 16 business partner; accomplice <wspólny ~SFX:nik
kaliber 408 calibre
ryb|-ka 1 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
wahać 17 (się) to hesitate; to vary, to fluctuate =zawahać
czerń 122 black, blackness <czarny
wał 38 embankment; shaft
Borys 58 a man’s name
kończ|-yna 5 limb <koniec #|(noun)
gryźć 608 to bite, to chew; (się) to clash (colours) =ugryźć
adopc|-ja 2 adoption <adoptować #|(noun)
dylemat 8 dilemma
ze-|rwa|-nie 3 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 18 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzen|-iać 7 to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf #||keep …ing
kilo 37 kilo <kilogram
troje 259 three (children, or a mixed group)
szyć 201 to sew =uszyć
prymitywny 6 primitive, crude
koktajl 54 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 157 to worry, to alarm <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
z-|martw|-ienie 3 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
koch|-an|-ek 75 lover (a man) <kochać #love|…-ed|one who
pointa 19 punchline, point (of a story)
klasyka 22 the classics
po-|szanowa|-nie 3 respect <szanować ~NOM:vn #done
kukurydza 164 maize, sweetcorn
za-|sil|-ać 7 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf #||keep …ing
za-|kłóc|-enie 3 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 361 beetroot; (insulting) yokel, lout
kanclerz 36 chancellor
talk 13 talc, talcum powder
równa|-nie 3 equation <równać ~NOM:vn
za-|braniać 85 to forbid, to ban <zabronić =zabronić ~ASP:ipf
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 29 hairdresser, barber
monopol 54 monopoly
nadzor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 169 hunter
zachwycać 85 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 3 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 600 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 17 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 15 poverty <ubogi ~SFX:stwo
Murzyn 53 black man (an old word, now felt to be offensive)
wy-|przedz|-ać 7 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf #||keep …ing
wydaw|-niczy 21 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
po-|leg|-ły 47 fallen, killed in action <polec ~PART:ly #done|lie|that has …
perła 266 pearl
lubuski 11 of the Lubusz region (in the west)
fanatyk 16 fanatic
czosnek 23 garlic
maść 9 ointment
ostrz|-e 90 blade <ostry
zioło 413 herb
szczęka 22 jaw
autentyczny 6 authentic, genuine
Kreml 141 the Kremlin
szata 19 robe, garment
operować 12 to operate (on) =zoperować
dojrzeć 219 to ripen, to mature; to catch sight of =dojrzewać
buzia 31 (affectionate) face, mouth; kiss
odsłon|-a 5 new version; page view; scene (of a play) <odsłonić
pseudo 37 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 11 gay <gej ~ADJ:ski
drzeć 389 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 16 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 90 Zabrze (a city in Silesia)
subtelny 6 subtle, delicate
rozważa|-nie 3 consideration <rozważać ~NOM:vn
od-|czyt 8 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 35 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 1 carrot <marchew ~DIM:fn
wy-|czu|-cie 33 feel, sense, tact <wyczuć ~NOM:vn
turbo 37 turbo, turbocharger
idol 117 idol
po-|patrzyć 91 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
norwe|-ski 11 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 19 cassette, tape
gramatyka 22 grammar
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
nie-|let|-ni 55 underage <lato #|year|(adjective)
menadżer 126 manager
blondyn|-ka 1 blonde, fair-haired woman <blondyn ~SFX:fem
strzała 115 arrow
po-|średni 55 indirect; intermediate <średni #(faded)|middle
nuta 19 note (in music); hint, touch
oliwa 5 olive oil
żenujący 21 embarrassing
symbol|-izować 475 to symbolise <symbol ~VRB:ować
studnia 31 well (for water)
biel|-ić 510 to whiten, to whitewash <biały ~VRB:ić
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
pot 8 sweat
nad-|miar 26 excess, surplus <miara #over
koryto 134 trough; riverbed
po-|dróż|-nik 16 traveller, explorer <podróż ~SFX:nik
na-|ucz|-ać 7 to teach (formal) <nauczyć =nauczyć ~ASP:ipf #||keep …ing
pomoc|-nicz|-y 21 auxiliary, ancillary <pomocnik
święc|-ić 200 to bless; to celebrate <święty =poświęcić ~VRB:ić
systemat|-yczny 6 systematic, regular <system ~INTL:yczny
szereg|-owy 0 terraced (dom szeregowy); ordinary, rank-and-file; (as a noun) private (soldier) <szereg ~ADJ:owy
łyżka 1 spoon
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 11 victorious, winning <zwycięzca ~ADJ:ski
Nepal 54 Nepal
łąka 22 meadow
nieograniczony 45 unlimited <ograniczyć
żałoba 191 mourning
mis|-ka 1 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 544 a sweet, a piece of candy <cukier ~DIM:m
od-|różn|-iać 17 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf #||keep …ing
blacha 135 sheet metal; baking tray
wy-|chow|-awczy 21 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 1 pill
perfekc|-yjny 6 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 1 fan (a woman) <fan ~SFX:fem
spektrum 51 spectrum
o-|zdob|-ny 6 decorative, ornamental <ozdoba ~ADJ:ny
truć 201 to poison =otruć
przy-|kryw|-ka 1 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 3 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 7 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 9 correctness <poprawny ~SFX:osc
obligacja 2 bond (in finance)
skarpet|-ka 1 sock <skarpeta ~DIM:fn
ob-|rób|-ka 1 processing, treatment <obrobić ~NOM:ek #all around|do
cham 365 boor, lout
alfabet 8 alphabet
elewacja 2 façade
belka 1 beam (of wood)
pospolity 118 common, ordinary
biżuteria 2 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 8 doctorate, PhD <doktor #|(noun)
dynamika 22 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 996 grain, cereals
wdowa 93 widow
ring 13 boxing ring
kreska 1 line, dash, stroke
autonomia 2 autonomy
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
dobr|-o-|byt 8 prosperity <byt ~CMP:compound #good||being
pasożyt 216 parasite
brud 30 dirt
zwierz|-ak 62 animal, pet <zwierzę #|(informal)
robak 62 worm, bug
samiec 830 male (of an animal) <sam
pal|-ny 0 flammable, combustible; (broń palna) a firearm <palić ~ADJ:alny
prze-|mow|-a 93 speech, address <przemówić #through|speak
lojaln|-ość 9 loyalty <lojalny ~SFX:osc
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
od-|cień 116 shade, hue <cień
upamiętniać 17 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive; rival <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 21 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
walnąć 87 to hit, to bang, to whack <walić =walić
wy-|kończ|-yć 14 to finish off; to wear out <kończyć =wykańczać #to the end
o-|pas|-ka 1 band (round the head or the arm); (opaska uciskowa) tourniquet <pas ~NOM:ek #around|belt|thing
prze-|j|-ęty 65 excited, moved, worried <przejąć ~PART:ny #through|take
narta 19 ski
stadium 51 stage (of an illness, a project)
o-|pracow|-ywać 69 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 12 to occupy
menedżer 126 manager
naleśnik 175 pancake, crêpe
pała 115 truncheon; F, the lowest mark (informal)
na-|wyk 13 habit <nawyknąć #into the habit|used to
lawa 5 lava
w-|ciskać 7 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
u-|zupełn|-ić 39 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
mąka 22 flour
elf 309 elf
s-|formuł|-owa|-nie 3 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 46 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
erotyczny 0 erotic
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
włókno 247 fibre
s-|późn|-ić 39 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
wilgot|-ny 6 damp, moist <wilgoć ~ADJ:ny
zupełny 6 complete, total
wy-|po-|wiedz|-enie 3 notice (ending a contract) <wypowiedzieć ~NOM:vn
gruz|-iński 11 Georgian <Gruzja ~ADJ:ski
kosz|-yk 18 basket <kosz ~DIM:m
panorama 5 panorama, skyline
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
Monachium 51 Munich
cząst|-eczka 1 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 9 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 6 useful <pożytek ~ADJ:ny
gwałc|-iciel 117 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 9 uncertainty <niepewny ~SFX:osc
zmagać 17 (się) to struggle, to grapple (with: z)
kub|-ański 11 Cuban <Kuba ~ADJ:ski #Cuba
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 3 counteraction <przeciwdziałać ~NOM:vn
ława 5 bench; coffee table
na-|po|-ić 433 to give a drink to, to water (animals) <poić =poić #full
milicja 2 militia; police (in communist Poland)
poprzedzać 7 to precede, to come before <poprzedzić =poprzedzić
pierścion|-ek 20 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 3 surprise, astonishment <zdziwić ~NOM:vn
bas 4 bass (a voice, a guitar)
mobiliz|-acja 2 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 3 warming; insulation <ocieplić ~NOM:vn
po-|strzel|-ić 49 to shoot and wound <strzelić #(faded)|shoot|(verb)
biuletyn 4 bulletin, newsletter
matma 5 maths (school slang) <matematyka
dzik 62 wild boar <dziki
zainicjować 10 to initiate
koordyn|-ator 29 coordinator <koordynować #|one who
łow|-ca 42 hunter <łowić ~SFX:agent
portugal|-ski 11 Portuguese <Portugalia ~ADJ:ski
animować 105 to animate
fach|-owiec 124 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 19 envelope
szpieg 190 spy
s-|tocz|-nia 31 shipyard <toczyć ~SFX:place #down|roll
krzyw|-a 155 curve <krzywy
trening|-owy 0 training <trening ~ADJ:owy
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
prze-|wozić 346 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 48 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
sensacja 2 sensation
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 21 workers’, staff- <pracownik #|the … one
pluton 4 platoon; Pluto; plutonium
klon 641 maple (klonu); clone (klona)
jeleń 407 stag, red deer; (informal) sucker
u-|kształt|-ować 10 to shape, form <kształtować =kształtować ~ASP:pf
magister|-ski 11 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 8 voluntary work <wolontariusz #|(noun)
o-|chronić 94 to protect (from: przed) <chronić =chronić ~ASP:pf
terminal 141 terminal
zając 981 hare
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 2 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 7 to make fun of, to ridicule <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 27 row, scene
Tunezja 2 Tunisia
krzywdzić 137 to harm, to hurt, to wrong =skrzywdzić
sierota 19 orphan
błyszczeć 136 to shine, gleam
głup|-iec 595 fool <głupi #stupid|one who
krata 19 bars, grating; check (pattern)
reaktor 50 reactor
centy-|metr 50 centimetre; tape measure <metr #hundredth
osiedlić 237 (się) to settle =osiedlać
z-|lot 8 rally, gathering <zlecieć ~NOM:zero #together|flight
kryształ 38 crystal
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 20 nook, quiet corner <kąt ~DIM:m #behind|corner|little
Belgrad 30 Belgrade
Wielkopolska 22 Greater Poland (the region around Poznań)
nić 414 thread
interfejs 4 interface
narzeka|-nie 3 complaining <narzekać ~NOM:vn
u-|biór 77 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 14 to measure out; to aim <mierzyć =wymierzać #out
papie|-ski 11 papal <papież ~ADJ:ski
oszczędzić 52 to save; to spare =oszczędzać
s-|płacić 59 to pay off, to repay <płacić =spłacać #down
elegancki 583 elegant, smart
roz-|patrzyć 14 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 202 frost, freezing weather
za-|brzmieć 493 to sound, to ring out <brzmieć =brzmieć #starting
frustr|-acja 2 frustration <frustrować ~INTL:cja
los|-owa|-nie 3 draw (of lots, a lottery) <losować ~NOM:vn #lot
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
mur|-owany 0 brick, stone; dead certain (informal) <murować ~PART:ny #wall
rockowy 0 rock (music)
luksus 4 luxury
kurz 84 dust
selekcja 2 selection
dyplomata 102 diplomat
wygoda 107 comfort, convenience
ob-|rot|-owy 0 revolving <obrót ~ADJ:owy
prze-|sł|-anka 1 premise, indication <przesłać #ahead|send|thing
pryzmat 8 prism; (przez pryzmat) in the light of
prze-|suwać 7 to move, to shift; to postpone <przesunąć =przesunąć ~ASP:ipf
kulinarny 0 culinary, cookery
ekspoz|-ycja 2 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 15 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 3 reasoning <rozumować ~NOM:vn
anulować 12 to cancel, annul
z-|niż|-ka 1 discount, reduction <zniżyć ~NOM:ek #down|low
specjalizacja 2 specialisation
wróż|-ka 1 fairy; fortune-teller <wróżyć ~SFX:fem #tell fortunes
etycz|-ny 0 ethical <etyka ~ADJ:ny
konwój 98 convoy
zamożny 6 wealthy, well-off
s-|praw|-n|-ość 9 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 213 champion, master (woman) <mistrz ~SFX:fem
Aleksandra 352 a first name
w-|draż|-ać 7 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf #||keep …ing
zaćm|-ienie 3 eclipse <zaćmić ~NOM:vn
bałty|-cki 11 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 181 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 16 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 1 neighbour (woman) <sąsiad ~SFX:fem
smród 70 stench <śmierdzieć
blisk|-ość 9 closeness <bliski ~SFX:osc
jutrz|-ejszy 138 tomorrow’s <jutro #|of …
patent 8 patent; (informal) clever trick
pudło 114 box; (at shooting) a miss
u-|pamięt|-n|-ić 39 to commemorate <pamiętny =upamiętniać ~VRB:ić #make
tablet 388 tablet (the computer)
razić 346 to dazzle; to offend, to jar
faszysta 41 fascist
migrant 43 migrant
ołów|-ek 20 pencil <ołów #|thing
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 5 disgrace, shame
socjologia 2 sociology
wy-|kopać 146 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 7 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 272 to transport <wieźć =przewozić #across
garnek 20 pot, saucepan
molestować 224 to harass, molest
antybiotyk 13 antibiotic
sztucz|-ka 1 trick <sztuka ~DIM:fn
Wilno 15 Vilnius
do-|jrza|-ł|-ość 9 maturity <dojrzały ~SFX:osc
mal|-eć 423 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
macica 24 womb, uterus
kaloria 2 calorie
w-|kracz|-ać 17 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf #||keep …ing
seks|-ualn|-ość 9 sexuality <seksualny ~SFX:osc
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 300 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
paskudny 6 nasty, ugly
cywiliz|-ować 105 to civilise <cywilizacja ~VRB:ować #civilisation
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 372 (się) to concern, be about (bookish)
z-|dominować 10 to dominate, to prevail <dominować =dominować ~ASP:pf
bój|-ka 1 fight, brawl <bić ~NOM:ek
noweliz|-acja 2 amendment (of a law) <nowelizować ~INTL:cja
maszyn|-owy 0 machine <maszyna ~ADJ:owy
Nigeria 2 Nigeria
u-|sprawiedliw|-ienie 3 excuse; note (for school) <usprawiedliwić ~NOM:vn
kronika 22 chronicle
partner|-stwo 15 partnership <partner ~SFX:stwo
po-|ciesz|-enie 3 consolation <pocieszyć ~NOM:vn
ws-|trząs 4 shock, tremor <wstrząsnąć
prze-|gapić 44 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
zazdrość 9 envy, jealousy
z-|łudz|-enie 3 illusion <łudzić ~NOM:vn #done
harmonia 2 harmony; accordion
ssać 862 to suck
u-|spokaj|-ać 17 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf #||keep …ing
kwartał 38 quarter (of a year)
irań|-ski 11 Iranian <Iran ~ADJ:ski
ekspansja 2 expansion
o-|żyw|-ić 44 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
rat|-ownik 16 rescuer, lifeguard <ratować ~SFX:nik
republikanin 210 Republican
głoś|-nik 18 loudspeaker <głośny ~SFX:nik
kolczyk 18 earring
drzew|-ko 56 small tree <drzewo ~DIM:fn
wier|-n|-ość 9 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 2 privatisation <prywatyzować ~INTL:cja
irlandz|-ki 11 Irish <Irlandia ~ADJ:ski
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
ogniwo 15 link (of a chain); cell (solar)
zbaw|-ienie 3 salvation <zbawić ~NOM:vn
nuda 34 boredom; bore (a person)
pierwiast|-ek 20 (chemical) element; root (in mathematics) <pierwszy #first|thing
księż|-na 155 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 2 concentration <koncentrować ~INTL:cja
wydoby|-wać 7 to extract, to get out; to mine <wydobyć =wydobyć ~ASP:ipf #|keep …ing
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
potom|-stwo 15 offspring <potomek ~SFX:stwo
hrabia 617 count (nobleman)
truc|-izna 113 poison <truć #|(noun)
roz-|mów|-ca 42 the person one is talking to <rozmowa ~SFX:agent
parter 26 ground floor
po-|ży|-tek 23 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 3 lap <okrążyć ~NOM:vn
widmo 15 spectre, ghost; spectrum
stos|-owny 6 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 5 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 9 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 2 stability, stabilisation <stabilizować ~INTL:cja
motto 134 motto
co|dzien|-n|-ość 9 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 757 canvas, linen
karton 4 cardboard; carton
szczer|-ość 9 sincerity, honesty <szczery ~SFX:osc
laser 50 laser
prze-|wod|-ni 55 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 164 orange (the fruit)
nie-|jasny 152 unclear <jasny ~ADJ:neg #not|clear
siać 839 to sow, to spread =posiać
jad 30 venom, poison
piorun 64 thunderbolt, lightning
głuchy 312 deaf; dull (of a sound)
limuzyna 5 limousine
Zofia 2 a first name
pornografia 2 pornography
Chopin 58 Chopin
łap|-ówka 1 bribe <łapa
w-|ciel|-ić 49 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
grzbiet 8 back (of an animal); ridge; spine (of a book)
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 9 innocence <niewinny ~SFX:osc
tka|-nina 5 fabric <tkać #|(noun)
po-|śpiech 73 hurry, haste <pospieszyć #(faded)|hurry
dwieście 576 two hundred
autyzm 4 autism
pod-|karpac|-ki 11 of the Podkarpacie region (in the south-east) ~ADJ:ski #at the foot of|Carpathians
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 2 jungle
wredny 6 mean, nasty (informal)
żreć 1031 to scoff, to gobble; to eat (of animals) =zeżreć
po-|wiad|-om|-ić 44 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
przy-|tom|-n|-ość 9 consciousness <przytomny ~SFX:osc
wy-|lecieć 240 to fly out, take off; to get fired (informal) <lecieć =wylatywać #out
komandor 29 captain (in the navy)
podły 143 mean, vile; foul, wretched
wy-|równ|-ać 32 to level, to even out; to equalise <równać =wyrównywać #to the end
inger|-encja 2 interference, intervention <ingerować ~INTL:cja
tapeta 19 wallpaper
truskawka 1 strawberry
kapusta 232 cabbage
egzotyczny 6 exotic
patron|-at 8 patronage, auspices <patron #|(noun)
pianino 15 (upright) piano
norm|-aln|-ość 9 normality <normalny ~SFX:osc
prze-|liczyć 14 to count (over); to convert (money); (się) to miscalculate <liczyć =przeliczać #over
kompozytor 29 composer <komponować
figur|-ka 1 figurine <figura ~DIM:fn
azyl 54 asylum
kontrast 88 contrast
bransolet|-ka 1 bracelet <bransoleta ~DIM:fn
fundament|-alny 0 fundamental <fundament ~INTL:alny
sokół 473 falcon
pchać 7 to push =pchnąć
pośrednik 16 middleman, agent
czaić 547 (się) to lurk, to lie in wait; to get it, to understand (informal)
z-|burz|-yć 14 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 5 mockery, a joke <kpić #|(noun)
historyj|-ka 1 short story, anecdote <historia ~DIM:fn #story
piana 5 foam
Mazowsze 90 Mazovia (the region around Warsaw)
dział|-acz|-ka 1 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 14 to lengthen, extend <długi =wydłużać ~VRB:ić #out
handl|-arz 36 dealer, trader <handel ~SFX:arz
zachodni|-o-|pomorski 11 West Pomeranian <pomorski ~CMP:compound #west||Pomeranian
nie-|powodz|-enie 3 failure <powodzenie ~ADJ:neg
sekretar|-ka 1 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
zieleń 122 green; greenery <zielony
kreacja 2 creation; outfit
za-|wołać 32 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 279 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
pasażer|-ski 11 passenger <pasażer ~ADJ:ski
wy-|ruszać 132 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
dup|-ek 222 arsehole, jerk (vulgar) <dupa #|one who
wywierać 7 to exert (influence, pressure) =wywrzeć
oblężenie 3 siege
Rzymianin 151 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 2 inspection
wice-|premier 29 deputy prime minister <premier #deputy
idiot|-yczny 6 idiotic <idiota ~INTL:yczny
tona 5 tonne, ton
instancja 2 level (of a court or office), authority
ryb|-ak 16 fisherman <ryba ~SFX:agent
po-|wiek|-a 22 eyelid <wieko #over|lid
Mołdawia 2 Moldova
traw|-nik 18 lawn <trawa ~SFX:nik
trzynaście 163 thirteen
spryt|-ny 6 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 3 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 20 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 59 to enrich; (się) to get rich <bogacić =wzbogacać #up
cytryna 5 lemon
słów|-ko 56 word (to learn), little word <słowo ~DIM:fn
czcionka 1 font, typeface
skarż|-yć 71 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
s-|kręcać 7 to turn (left, right); to twist <skręcić =skręcić ~ASP:ipf
instynkt 8 instinct
potępiać 7 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować ~VRB:ować
folia 2 plastic film, cling film; (metal) foil
na-|boż|-eństwo 15 church service <nabożny ~SFX:stwo #on|God
gum|-owy 0 rubber <guma ~ADJ:owy
baner 356 banner (advertising)
pedagog 190 educator, school counsellor
morał 38 moral (of a story)
beton|-owy 0 concrete <beton ~ADJ:owy
koch|-an|-ka 1 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 41 journalist, commentator
ofensywa 5 offensive
skłaniać 17 to induce, to prompt, to persuade <skłonić =skłonić
cnota 373 virtue
synonim 4 synonym
adoptować 12 to adopt (a child, an animal) =zaadoptować
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 42 liar <kłamać ~SFX:agent
roz-|patr|-ywać 69 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerz|-ać 7 to widen, to extend, to expand <rozszerzyć =rozszerzyć ~ASP:ipf #||keep …ing
rekin 67 shark
prze-|kl|-eństwo 15 swear word, curse <przekląć ~SFX:stwo
lokomotywa 5 locomotive, engine
Kosowo 650 Kosovo
estetyka 22 aesthetics, look
hokej 616 ice hockey
metafora 27 metaphor
bank|-ow|-ość 9 banking <bankowy ~SFX:osc
mord 30 murder
gwałcić 200 to rape =zgwałcić
nie-|odpowied|-ni 55 unsuitable, inappropriate <odpowiedni ~ADJ:neg
brednia 31 nonsense, rubbish
piękn|-ość 9 beauty (a woman); beauty <piękny ~SFX:osc
s-|pak|-ować 10 to pack, to wrap <pakować =pakować ~ASP:pf
komplement 8 compliment
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
parlamentarzysta 41 member of parliament <parlament
s-|chwytać 32 to catch, seize <chwytać =chwytać #done
przestępczy 21 criminal
przeklinać 17 to swear, curse =przekląć
wyzwolić 973 to liberate, to free, to release =wyzwalać
niemy 0 mute; silent (of a film)
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 1 one-zloty coin, a zloty <złoty
od-|najd|-ywać 69 to find, to track down, to recover <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 18 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 20 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 17 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 166 gloomy, grim
perski 11 Persian
wiadro 160 bucket
biur|-o-|krac|-ja 2 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 7 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 20 glass (for wine, vodka) <kielich ~DIM:m
pękać 17 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 1 lens <soczewica ~DIM:fn
bliźni|-ak 292 twin <bliźni #near|the … one
konkurować 46 to compete
s-|kurwy|syn 846 son of a bitch (vulgar) <kurwa #out of|whore|son
uprzejmy 6 polite, kind
wokalista 41 singer, vocalist
szlag 13 (only in curses) szlag by to trafił!: damn it!
apostoł 168 apostle
hasztag 13 hashtag
młyn 64 mill
skrzypce 844 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 17 to look, to glance (at: na) =spojrzeć #(faded)
prze-|kręt 8 (informal) scam, swindle <przekręcić #past|turn
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
o-|zdobić 739 to decorate, to adorn <zdobić =zdobić ~ASP:pf
poziom|-y 0 horizontal <poziom
larwa 5 larva
wy-|cof|-ywać 69 to withdraw, to pull out <wycofać =wycofać ~ASP:ipf
darow|-izna 113 donation <darować #|(noun)
immunitet 8 immunity (from the law)
u-|rosnąć 488 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 613 nail (for a hammer)
Jerozolima 5 Jerusalem
zadowol|-enie 3 satisfaction <zadowolić ~NOM:vn
iskra 315 spark
mnożyć 697 to multiply =pomnożyć
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
wy-|czyn 4 feat, exploit <czyn
Estonia 2 Estonia
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
Hiszpan 374 Spaniard <Hiszpania
narzeczona 155 fiancée
na-|szyj|-nik 18 necklace <szyja ~SFX:nik #on|neck
przewodnictwo 15 chairmanship, leadership
symulacja 2 simulation
faszyzm 4 fascism
empatia 2 empathy
wąs 64 moustache (often plural: wąsy); whisker
wiel|-o-|ryb 67 whale <ryba ~CMP:compound #great||fish
fikcja 2 fiction
teologia 2 theology
o-|słab|-ienie 3 weakness, weakening <osłabić ~NOM:vn
apetyt 8 appetite
Cygan 374 Gypsy (the politer word is Rom)
krzak 655 bush
tłumić 161 to suppress, to stifle, to muffle =stłumić
kapela 79 band (rock, folk)
fraza 5 phrase
jedn|-o-|czes|-ny 152 simultaneous <czas ~CMP:compound #one||time
ster 26 rudder, helm
gęst|-ość 9 density <gęsty ~SFX:osc
boj|-ownik 16 fighter (for a cause) <bój ~SFX:nik
humanitarny 6 humanitarian
fabul|-arny 0 with a plot; (film fabularny) feature film <fabuła ~INTL:alny
u-|chronić 204 to protect, to save from <chronić #away
za-|mieszać 32 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
grafik 16 graphic designer <grafika
panien|-ka 1 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 42 counsellor (radca prawny: legal adviser) <radzić ~SFX:agent
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
nie-|zadowol|-ony 45 dissatisfied, displeased <zadowolony ~ADJ:neg
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
now|-o-|jor|-ski 11 New York ~CMP:compound #New||York
rys 4 feature, trait; outline
pod-|po-|wiadać 25 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 3 notice, notification <zawiadomić ~NOM:vn
przystań 122 harbour, marina; haven
właśc|-iciel|-ka 1 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 1 player, competitor (a woman) <zawodnik ~SFX:fem
z-|łoż|-e 447 deposit (of ore, gas) <złożyć #together|lay
milion|-er 29 millionaire <milion #|one who
prze-|czu|-cie 33 premonition, hunch <przeczuć ~NOM:vn
legalizacja 2 legalisation
burger 362 burger
syrena 5 mermaid; siren
o-|brzeż|-e 90 edge, outskirts <brzeg
prze-|krój 98 cross-section <przekroić #through|cut
prze-|kształc|-enie 3 transformation <przekształcić ~NOM:vn
z-|rywać 7 to tear off; to pick; to break up (with: z) <zerwać =zerwać ~ASP:ipf
jezd|-nia 31 roadway, carriageway <jeździć ~SFX:place #drive
Kopenhaga 48 Copenhagen
iryt|-ujący 21 irritating <irytować ~PART:acy
szkielet 8 skeleton
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
skandynaw|-ski 11 Scandinavian <Skandynawia ~ADJ:ski
kolegium 51 college; panel, board
święt|-ość 9 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 18 student hall of residence <akademia #|(noun)
wybaczać 17 to forgive, to excuse <wybaczyć =wybaczyć
za-|por|-a 233 dam; barrier ~NOM:zero #shut|push
pub 4 pub
żyw|-ot 149 life (literary) <żyć
malina 5 raspberry
sło|-ik 18 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
alergia 2 allergy
zadowolić 49 to satisfy, to please =zadowalać
intymny 6 intimate
pięta 19 heel
lakier 26 varnish, lacquer; (do włosów) hairspray
idiot|-ka 1 idiot (a woman) <idiota ~SFX:fem
mazurek 685 mazurka (a dance); flat Easter cake with icing
ws-|pomóc 952 to support, to aid <pomóc =wspomagać #up
z-|mierzch 73 dusk, twilight <zmierzchać #done|dark
u-|walniać 7 to free, to release <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 142 tower block, high-rise <wieża
wy-|lot 8 departure (by air); outlet, end (of a street) <wylecieć ~NOM:zero
harmonogram 4 timetable, schedule
u-|świadam|-iać 7 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf #||keep …ing
u-|ruch|-am|-iać 7 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
kresk|-ówka 1 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 92 to work for a while; to work on <pracować #a while
myśliw|-iec 142 fighter plane <myśliwy #hunter|the … one
przy-|wódz|-two 15 leadership <przywódca ~SFX:stwo #to|lead
ob-|jaw|-ienie 3 revelation <objawić ~NOM:vn
dynastia 2 dynasty
kibic|-ować 46 to support, to root for <kibic ~VRB:ować
wy-|przeda|-ż 72 sale, clearance <wyprzedać #to the end|sell|(noun)
wtórny 0 secondary; unoriginal
nie-|u-|nik|-niony 45 inevitable <uniknąć #not|away|vanish
sakrament 8 sacrament
dziekan 53 dean
po-|wita|-nie 3 welcome, greeting <powitać ~NOM:vn
bomb|-owy 0 bomb; (informal) terrific <bomba ~ADJ:owy
trofeum 51 trophy
czad 30 carbon monoxide; (informal) something great: ale czad!, how cool!
chwyt 8 grip, hold; trick <chwycić
po-|chwał|-a 115 praise <pochwalić ~NOM:zero #done|praise
siat|-k|-arz 36 volleyball player <siatka ~SFX:arz #net
rolka 1 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
mięs|-ny 152 meat, made of meat <mięso ~ADJ:ny
ob-|ję|-t|-ość 9 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
kulisa 5 (mostly plural, kulisy) the wings of a stage; (za kulisami) behind the scenes
karate 37 karate
wójt 283 head of a rural commune
dwu|tlen|-ek 23 dioxide <tlenek ~CMP:number #two|oxygen|(noun)
po-|dziel|-ać 7 to share (a view) <dzielić ~ASP:ipf #(faded)||keep …ing
wędrować 46 to wander, to hike =powędrować
misjon|-arz 36 missionary <misja ~SFX:arz
kosmita 102 alien, extraterrestrial <kosmos
handl|-ować 129 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 2 surgery (the field) <chirurg #|(noun)
po-|sunię|-cie 33 move <posunąć ~NOM:vn
roz-|licz|-enie 3 settlement (of accounts) <rozliczyć ~NOM:vn
dubbing 13 dubbing
dyżur 26 duty (one’s turn on duty)
wiatr|-ak 18 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 9 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
manager 126 manager (also spelt menedżer)
paranoja 185 paranoia
wy-|prób|-ować 10 to try out, test <próbować #out
musical 54 musical (a show)
Słowianin 151 a Slav
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
bark 13 shoulder
Etiopia 2 Ethiopia
masaż 84 massage
u-|rządzać 7 to furnish, to arrange, to organise <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 16 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 9 impatience <niecierpliwy ~SFX:osc
klapa 5 flap, hatch; flop, failure
inform|-ator 29 informer, informant <informować #|one who
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 9 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
krzywy 0 crooked
belgij|-ski 11 Belgian <Belgia ~ADJ:ski
z-|wrot|-ny 6 return; returnable (butelka zwrotna); turning (punkt zwrotny: turning point); reflexive <zwrot ~ADJ:ny
sierżant 43 sergeant
traf|-ny 6 apt, accurate <trafić ~ADJ:ny
jagoda 107 bilberry, blueberry; berry
grawitacja 2 gravity
wyłonić 94 to select; (się) to emerge =wyłaniać
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 3 referral <skierować ~NOM:vn
Malta 19 Malta
po-|mieścić 78 to hold, to accommodate, to fit <mieścić =mieścić #done
nie-|s-|kończ|-ony 45 infinite, endless <skończyć ~PART:ny #not|done|end
widel|-ec 229 fork <widły #|little
u-|czyn|-ek 23 deed <uczynić ~NOM:ek
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
przyjaźn|-ić 807 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
homofobia 2 homophobia
kwalifikac|-yjny 0 qualifying; (rozmowa kwalifikacyjna) job interview <kwalifikacja ~INTL:yjny
dziesięcio|leci|-e 68 decade; tenth anniversary <lato ~CMP:number #ten|years|(noun)
drastyczny 6 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 4 lens (of a camera)
manifest 88 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 5 range; scale (in music)
paka 22 crate; (slang) gang, jail
skazić 119 to contaminate =skażać
po-|witać 32 to welcome, to greet <witać =witać ~ASP:pf
korespondent 43 correspondent
z-|wiast|-un 64 trailer (of a film); herald <zwiastować #(faded)|news|one who
po-|psuć 104 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 4 paradox
raca 24 flare, rocket (a signal, a firework)
o-|la|-ć 208 to ignore, to not bother with (slang) <lać =olewać #all over
stok 13 slope
przy-|mierz|-e 90 alliance, covenant #to|peace
prze-|strasz|-yć 14 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 17 to knock (at a door) =zapukać
flora 27 flora
Syberia 2 Siberia
stopni|-owy 0 gradual <stopień ~ADJ:owy
arogancja 2 arrogance
nora 27 burrow; dump, hovel
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
monarchia 2 monarchy
róż|-aniec 198 rosary <róża #rose|thing
patelnia 31 frying pan
za-|kład|-nik 16 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 490 to get out; (się) to get out <dostać =wydostawać #out
przy-|zwol|-enie 3 consent, permission (bookish; often silent) ~NOM:vn #to|allow|…-ing
farmer 29 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 16 singer <śpiewać ~SFX:agent
kwaś|-ny 6 sour <kwas ~ADJ:ny
skór|-ka 1 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 249 birch
prze-|pełn|-ić 39 to overfill <pełny =przepełniać ~VRB:ić #too much
za-|pał 38 enthusiasm, zeal <zapalić ~NOM:zero
ład 30 order, harmony
star|-os|-two 15 district council offices (of a powiat) <starosta ~SFX:stwo
hol 54 hall, lobby; tow
kupon 4 coupon
nie-|śmiały 47 shy <śmiały ~ADJ:neg
skandal|-iczny 0 scandalous <skandal ~INTL:yczny
knajpa 5 pub, bar (informal)
za-|chwyt 8 delight, admiration <zachwycić #|grasp
hrab|-stwo 15 county <hrabia ~SFX:stwo
za-|tru|-cie 33 poisoning <zatruć ~NOM:vn
bat 149 whip
urazić 119 to offend, to hurt =urażać
przy-|zwyczaj|-enie 3 habit <przyzwyczaić ~NOM:vn
apokalipsa 5 apocalypse
zwierz|-ęcy 21 animal <zwierzę #beast|of …
wid|-owisko 63 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 3 breathing <oddychać ~NOM:vn
o-|słab|-ić 44 to weaken <słaby =osłabiać ~VRB:ić #make
alkohol|-ik 16 alcoholic <alkohol #|one who
wy-|szkol|-ić 49 to train, to instruct <szkolić =szkolić ~ASP:pf
islam|-ista 41 Islamist <islam ~INTL:ista
mundial 54 World Cup (in football)
whisky 310 whisky
prze-|do-|stać 343 (się) to get through <dostać =przedostawać #through
wspinać 17 (się) to climb =wspiąć
torturować 12 to torture
wywrzeć 282 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
aktu|-aln|-ość 9 being up to date; (aktualności) the news <aktualny ~SFX:osc
Bieszczady 74 the Bieszczady Mountains (far south-east)
po-|bud|-ka 1 wake-up call; motive <pobudzić ~NOM:ek #(faded)|wake|thing
u-|jś|-cie 33 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 140 drake <kaczka #duck|male
kawaler 126 bachelor
przy-|kaz|-ać 451 to instruct, to enjoin (bookish) <kazać =przykazywać
minerał 38 mineral
aktor|-ski 11 acting, actor’s <aktor ~ADJ:ski
od-|ruch 73 reflex <ruch
łap|-ka 1 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 1 granddaughter <wnuk ~SFX:fem
harcerz 36 scout
pis|-ownia 31 spelling <pisać #|(noun)
za-|kłócać 7 to disturb, to disrupt <zakłócić =zakłócić ~ASP:ipf
dobr|-oć 9 kindness, goodness <dobry #|-ness
okradać 7 to rob =okraść
przy-|chod|-nia 31 clinic, outpatient surgery <przychodzić ~SFX:place #to|go
Kenia 2 Kenya
wykwalifikowany 0 qualified, skilled
popcorn 4 popcorn
u-|ży|-tecz|-ny 6 useful <użytek ~ADJ:ny #(faded)|use
likwidować 12 to close down, to abolish, to get rid of =zlikwidować
Białorusin 53 a Belarusian <Białoruś
za-|pomn|-ienie 3 oblivion <zapomnieć ~NOM:vn
u-|nie-|moż|-liw|-ić 44 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 7 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
Tajwan 4 Taiwan
spójny 6 coherent, consistent
lizać 674 to lick =polizać
o-|żen|-ić 94 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
trząść 905 to shake; (się) to shiver, to tremble =zatrząść
znicz 60 candle for a grave
ochot|-nicz|-y 21 volunteer <ochotnik
za-|przyjaźn|-ić 39 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
wy-|chowa|-wca 42 class teacher; educator <wychować ~SFX:agent #to the end|rear|one who
lojalny 6 loyal
kac 251 hangover
u-|rwać 130 to tear off; to break off; (się) to come off <rwać =urywać #off
prezydent|-ura 27 presidency <prezydent #|-ure
zaległ|-ość 9 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 26 stroke (medical) <uderzyć #(faded)|strike
spekulacja 2 speculation
bog|-ini 213 goddess <bóg ~SFX:fem #god|female
garst|-ka 1 a handful <garść ~DIM:fn
precyz|-yjny 6 precise <precyzja ~INTL:yjny
wata 19 cotton wool; (wata cukrowa) candyfloss
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 7 to grab <chwycić =chwycić
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
odwet 8 retaliation
zabór 77 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 1 candle (small) <świeca ~DIM:fn #candle
seans 186 showing (at a cinema); séance
pień 273 trunk (of a tree)
hektar 50 hectare
pereł|-ka 1 little pearl, gem <perła ~DIM:fn
stres|-ować 46 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 1 pin; stiletto heel
episkopat 8 the bishops of a country (as a body)
grob|-owiec 142 tomb <grób
orientować 86 to orientate; (się) to know about, to find one’s way around =zorientować
z-|u-|ży|-ć 104 to use up, to consume; to wear out <użyć =zużywać #done|(faded)|use
u-|piec 342 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 16 leftie (disparaging) <lewy #|the … one
most|-ek 430 small bridge; breastbone <most ~DIM:m
kandyd|-ować 46 to stand, run (for office) <kandydat ~VRB:ować #candidate
pielgrzym 53 pilgrim
Trój|miast|-o 371 the Tricity (Gdańsk, Gdynia and Sopot) <miasto ~CMP:number #three|town
cham|-ski 11 boorish, rude <cham ~ADJ:ski
lobby 37 lobby
w-|rodz|-ony 45 inborn, innate <rodzić ~PART:ny #in
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
słynąć 850 to be famous (for: z)
zastanow|-ienie 3 reflection, thought <zastanowić ~NOM:vn
Wenecja 2 Venice
loteria 2 lottery
Genewa 5 Geneva
kaszel 631 cough
ferie 154 winter holidays (from school)
z-|mieszać 32 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 609 to heat, to warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 3 convenience, help <ułatwić ~NOM:vn
tusz 61 ink; mascara (tusz do rzęs)
przyrząd 30 instrument, device
pieczęć 334 seal, stamp
o-|bud|-owa 93 casing, housing (of a device) <obudować #||(noun)
wyć 218 to howl =zawyć
tworz|-ywo 15 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
blues 148 blues (the music)
godło 114 emblem, coat of arms
wysunąć 96 to pull out; to put forward =wysuwać
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
przeciek 13 leak <przeciekać
druk|-arnia 306 printing house <drukować ~SFX:place
trądzik 13 acne
tonąć 395 to drown; to sink (of a ship: zatonąć) =utonąć
łacina 5 Latin
potrącić 59 to knock down (with a car); to deduct =potrącać
prze-|jawiać 7 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 81 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 8 yoghurt
spostrzeż|-enie 3 observation <spostrzec ~NOM:vn
u-|chwycić 59 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 1 plug; plug-in <wtykać ~NOM:ek #in|stick
klocek 20 block; (klocki) building bricks (a toy)
dziedziczyć 71 to inherit =odziedziczyć
rap|-er 29 rapper <rap #|one who
plaga 48 plague
gum|-ka 1 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 19 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 1 (little) family <rodzina ~DIM:fn
szesnaście 163 sixteen
kandydat|-ka 1 candidate (a woman) <kandydat ~SFX:fem
o-|rzec 731 to rule, to pronounce (in court) <rzec =orzekać #done
kakao 37 cocoa
o-|strzał 38 shelling, fire <ostrzelać ~NOM:zero #all over|shot
do-|żywoci|-e 68 life sentence <żywot #to the end of|life
pokryw|-a 5 lid, cover <pokrywać
protestant 43 Protestant (a man)
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
austria|-cki 11 Austrian <Austria ~ADJ:ski
ob-|wod|-nica 24 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 31 stable (for horses) <stać ~SFX:place #stand
fontanna 5 fountain
głup|-ek 222 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 1 ham
anioł|-ek 354 little angel <anioł ~DIM:m
tabu 37 taboo
azot 8 nitrogen
na-|cisnąć 180 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 2 collision, clash
stodoła 336 barn
gospod|-yni 213 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 3 difficulty, obstruction <utrudnić ~NOM:vn
podważać 7 to call into question, undermine; to prise up =podważyć
kampus 4 campus
now|-o-|rod|-ek 121 newborn baby <nowy ~CMP:compound #new||be born|one who
kanon 4 canon
s-|prost|-ać 100 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 1 little pig; mumps (the illness) <świnia ~DIM:fn
doskonal|-ić 192 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
łono 15 womb, lap (literary)
bierny 6 passive
lama 5 llama
wy-|naleźć 960 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 7 to cover, to block (a view) <zasłonić =zasłonić
z-|bliż|-enie 3 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 150 tight, cramped
od-|cisk 13 print, imprint; corn (on a foot) <odcisnąć ~NOM:zero #off|press
opiek|-un|-ka 1 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 160 fur, fur coat
płytki 162 shallow
odzwierciedlić 237 to reflect, to mirror =odzwierciedlać
metropolia 2 metropolis
człowiecz|-eństwo 15 humanity, being human <człowiek ~SFX:stwo
twór 77 creation, formation <tworzyć
filia 2 branch (of a library, a firm)
przy-|bliż|-yć 14 to bring closer; to explain, to outline <bliski =przybliżać ~VRB:ić #close
statuet|-ka 1 statuette <statua ~DIM:fn
interweniować 46 to intervene
sejm|-ik 13 regional assembly <sejm ~DIM:m
klawisz 60 key (of a keyboard or piano)
lamp|-ka 1 (small) lamp; glass (of wine) <lampa ~DIM:fn
równoległy 47 parallel
krążek 20 disc; puck; record
szampon 4 shampoo
przy-|by|-sz 806 newcomer, stranger <przybyć #arriving|be|one who
wy-|muszać 7 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burz|-ać 76 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf #||keep …ing
sypać 194 to pour (dry things); to snow hard
gnój 98 dung, manure; (rude, of a man) bastard <gnić
plantacja 2 plantation
smycz 72 lead, leash
prze-|kąs|-ka 1 snack, starter <przekąsić ~NOM:ek #a little|bite
po-|sunąć 96 to move, to push along; (się) to advance <sunąć =posuwać #along
czyst|-ka 1 purge <czysty #|thing
atut 8 asset, strong point; trump (in cards)
intelekt 8 intellect
cór|-eczka 1 little daughter, dear daughter <córka ~DIM:fn
dżem 4 jam
kowal 117 blacksmith
bikini 37 bikini
now|-ina 5 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 3 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
moc|-ar|-stwo 15 superpower, great power <mocarz ~SFX:stwo
puls 4 pulse
j|-eniec 231 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 3 essay, composition (school) <wypracować ~NOM:vn
przestarzały 47 outdated, obsolete <stary
Łotwa 5 Latvia
kamizelka 1 waistcoat, vest
po-|bawić 193 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kumać 101 (slang) to get it, to understand
Hawaje 225 Hawaii
na-|ruszyć 14 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przy-|lecieć 240 to arrive by air, fly in <lecieć =przylatywać #arriving
alimenty 74 child support, alimony
wyniknąć 961 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 3 supposition, guess <przypuścić ~NOM:vn
chłodz|-ić 137 to cool, to chill <chłodny ~VRB:ić
sentyment 8 fondness, sentiment
życi|-o-|rys 4 CV; life story <życie ~CMP:compound #life||outline
slogan 4 slogan
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
zalogować 10 (się) to log in
nie-|z-|licz|-ony 45 countless <zliczyć ~ADJ:neg #not|done|count
po-|słusz|-eństwo 15 obedience <posłuszny ~SFX:stwo
okruc|-ieństwo 15 cruelty <okrutny ~SFX:stwo
Eurowizja 2 Eurovision (the song contest)
s-|pal|-iny 83 exhaust fumes <spalić #up|burn|(noun)
fantastyka 22 fantasy, science fiction
u-|gryźć 448 to bite (once) <gryźć =gryźć #off
sympat|-yk 16 sympathiser, supporter <sympatia #|one who
uczta 19 feast
z-|grup|-owa|-nie 3 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 2 air conditioning <klimat
stoł|-ek 20 stool <stół ~DIM:m
etykieta 19 label; etiquette
nie-|zadowol|-enie 3 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
Podlasie 68 Podlasie (a region in the east)
tropikalny 0 tropical
za-|kręt 8 bend, turn (in a road) <zakręcić ~NOM:zero #behind|turn
konwersacja 2 conversation
u-|trudn|-ić 39 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
łód|-ka 1 (small) boat <łódź ~DIM:fn
roz-|strzelać 32 to execute by firing squad <strzelać #apart
ewakuować 86 to evacuate
skórz|-any 0 leather <skóra #|(adjective)
s-|kręcić 59 to turn (left, right); to twist <kręcić =skręcać #aside
fasola 2 beans
jeźdz|-iec 625 rider <jeździć ~SFX:agent
wy-|szukać 32 to find, to look up <szukać =wyszukiwać #out
egzystencja 2 existence
spoden|-ki 125 shorts <spodnie ~DIM:fn
u-|top|-ić 44 to drown, to sink <topić =topić ~ASP:pf
władać 17 to rule; to have command of (a language)
specyfika 22 specific character
dyskurs 4 discourse
lok 18 curl, lock of hair
śruba 5 screw, bolt
wy-|trzyma|-ł|-ość 9 endurance, strength <wytrzymały ~SFX:osc
kruk 62 raven
apelacja 2 appeal (in court)
na-|pływ 4 inflow, influx <napłynąć ~NOM:zero
konsulat 8 consulate <konsul
komornik 16 bailiff
przy-|trafić 193 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 2 illusion
wy-|buchać 17 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
tama 5 dam
o-|późn|-ić 39 to delay, to hold up <późny =opóźniać ~VRB:ić #make
roz-|różn|-iać 7 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf #||keep …ing
roz-|liczać 7 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 7 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 155 mother-in-law <teść #|(noun)
od-|dal|-ać 17 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf #||keep …ing
feminizm 4 feminism
nie-|prawidłow|-ość 9 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 17 to bet on; to surround, line <stawiać #around
na-|suwać 76 (się) to come to mind; to slide on, to pull (a cap) down <nasunąć =nasunąć ~ASP:ipf
Cypr 26 Cyprus
roz-|mnażać 7 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
ostrożny 6 careful
susz|-a 164 drought <suchy
wróbel 470 sparrow
passa 5 run (of luck)
histeria 2 hysteria, hysterics
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 9 infinity <nieskończony ~SFX:osc
s-|płonąć 145 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 35 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 52 to do, cause (harm, damage) =wyrządzać
autograf 4 autograph
teraź|-n|-iejsz|-ość 9 the present <teraźniejszy ~SFX:osc #||of …
szew 882 seam; stitch <szyć
konkurent 43 competitor, rival
u-|zgodn|-ić 39 to agree on, settle <zgodny =uzgadniać ~VRB:ić #make|in agreement
gmach 73 large building, edifice
delfin 67 dolphin
derby 74 derby (a match between local rivals)
do-|wieść 386 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
za-|rys 4 outline <rysować #starting|draw
staruszka 1 old lady <stary
koordyn|-acja 2 coordination <koordynować ~INTL:cja
traf|-ienie 3 hit <trafić ~NOM:vn
determinacja 2 determination
łokieć 419 elbow
kasza 24 groats, buckwheat, barley (cooked grain)
rys|-ownik 16 illustrator, cartoonist <rysować ~SFX:nik
bęben 508 drum
rzygać 57 to puke (crude)
dziób 580 beak; (of a ship) bow
kiosk 13 kiosk, newsstand
s-|prowokować 10 to provoke <prowokować =prowokować ~ASP:pf
wyż|-sz|-ość 9 superiority <wyższy ~SFX:osc #high|-er
firm|-owy 0 company (as in company car) <firma ~ADJ:owy
bezczelny 6 cheeky, insolent
o-|świec|-enie 3 enlightenment; the Enlightenment <oświecić ~NOM:vn
wietnam|-ski 11 Vietnamese <Wietnam ~ADJ:ski
brunatny 6 dark brown
referat 8 paper, presentation
licytacja 2 auction, bidding
wstążka 1 ribbon
satyra 27 satire
zawór 77 valve
za-|strzec 304 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
metodo|-logia 2 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 3 worsening <pogorszyć ~NOM:vn
czarodziej 376 wizard <czar
po-|czę|-cie 33 conception <począć ~NOM:vn
nocleg 13 a night’s lodging <noc
mrok 13 darkness, dusk
o-|zdob|-a 191 decoration <ozdobić ~NOM:zero
bawełna 5 cotton
skarpeta 19 sock
esej 61 essay
autorytarny 0 authoritarian
stanik 18 bra
taksówk|-arz 36 taxi driver <taksówka ~SFX:arz
muza 5 muse; music (slang)
rat|-ownicz|-y 21 rescue <ratownik
tele-|komunik|-acja 2 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
repertuar 26 repertoire; what is on (at a cinema, a theatre)
kozioł 651 billy goat <koza
popiół 775 ash
obelga 48 insult
Szanghaj 61 Shanghai
od-|żyw|-ia|-nie 3 nutrition, diet <odżywiać ~NOM:vn
po-|suwać 17 to move, to push along; (się) to advance <posunąć =posunąć ~ASP:ipf
kret 216 mole (the animal)
po-|głos|-ka 1 rumour <głosić #here and there|voice|thing
otył|-ość 9 obesity <otyły ~SFX:osc
od-|palać 7 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 9 humidity <wilgotny ~SFX:osc
perkusja 2 drums, drum kit
abstrakcyjny 0 abstract
zdobyw|-ca 42 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 6 elastic, flexible
przy-|tulać 7 to hug, to cuddle, to hold close <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
przeczyć 123 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 33 disappearance <zaginąć ~NOM:vn
relikwia 2 relic
szeryf 58 sheriff
młot|-ek 20 hammer <młot ~DIM:m
kasta 232 caste
szwagier 886 brother-in-law
renta 19 pension (for people who cannot work: disability pension)
spaghetti 37 spaghetti
anty-|koncep|-cja 2 contraception <koncepcja ~INTL:cja #against|conceive
plon 4 crop, yield
Stambuł 38 Istanbul
uprzejm|-ość 9 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
chwycić 369 to grab =chwytać
prze-|kl|-ęty 65 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 206 to get in the way, to prevent <szkodzić =przeszkadzać #across
hełm 4 helmet (a soldier’s)
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 436 sociologist
wy-|po-|czyn|-ek 23 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
prze-|sunię|-cie 33 shift <przesunąć ~NOM:vn
nawóz 202 fertiliser, manure
preparat 8 preparation (a medicine, a chemical)
o-|panow|-any 0 composed, calm <opanować ~PART:ny
montować 12 to install, to fit, to mount =zamontować
fajerwerk 13 firework
pogrążyć 14 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążać
posąg 13 statue
sklep|-ik 13 small shop; (school) tuck shop <sklep ~DIM:m
abonament 8 subscription; season ticket
procesja 2 procession
rzęsa 5 eyelash
pakt 8 pact
natężenie 3 intensity
wy-|płacić 59 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
z-|rzut 8 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 23 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
pacha 135 armpit
żebro 160 rib
ciecz 72 liquid
cisnąć 539 to press, to pinch
upoważnić 39 to authorise =upoważniać
podkład 30 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 3 awakening <przebudzić ~NOM:vn
siano 15 hay; (informal) money
z-|różn|-ic|-owa|-nie 3 diversity <zróżnicować ~NOM:vn
ślimak 62 snail
szampan 147 champagne
grzebać 194 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 90 borderland <granica ~NPFX:place #along|border|(noun)
Atlantyk 13 the Atlantic
szat|-nia 31 cloakroom; changing room <szata ~SFX:place
konfiguracja 2 configuration
s-|korumpować 10 to corrupt <korumpować =korumpować #done
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 74 trouble, a tight spot
kontener 50 container; skip (for rubbish)
doł|-ek 20 small hole; dimple <dół ~DIM:m #hole|little
kotlet 149 cutlet, chop
linij|-ka 1 ruler; line (of text) <linia ~DIM:fn
jelen|-i 55 deer’s <jeleń ~ADJ:animal #stag|of …
pochwa 250 vagina; sheath, scabbard
po-|rywać 7 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
mit|-o-|logia 2 mythology <mit ~CMP:compound #||study
kontrol|-er 29 inspector, controller <kontrola #|one who
parkiet 8 parquet; dance floor
Serb 58 Serb <Serbia
kon|-ina 5 horse meat <koń ~SFX:ina #horse|meat
joga 48 yoga
od-|now|-a 723 renewal, restoration <odnowić
czerwień 122 red, redness <czerwony
renowacja 2 renovation
imien|-iny 83 name day <imię #|(noun)
widocz|-n|-ość 9 visibility <widoczny ~SFX:osc
o-|cal|-enie 3 rescue, survival <ocalić ~NOM:vn
barykada 34 barricade
adekwatny 6 appropriate, matching
młodzieniec 429 young man, youth (bookish) <młody
szuflada 34 drawer
bułgar|-ski 11 Bulgarian <Bułgaria ~ADJ:ski
za-|owoc|-ować 92 to bear fruit, result (in: INS) <owocować =owocować ~VRB:ować #starting|fruit
wy-|kończ|-ony 45 exhausted, worn out (informal); finished <wykończyć ~PART:ny
na-|potk|-ać 32 to come across, encounter =napotykać #onto|bump into (old)|(verb)
narzeczony 45 fiancé; (narzeczona) fiancée
śmietana 5 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 34 (informal) embarrassment, cringe
krewetka 1 prawn, shrimp
talia 2 waist; pack (of cards)
partyzant 43 partisan, guerrilla
w-|ciel|-enie 3 incarnation <wcielić ~NOM:vn
balet 8 ballet
przy-|sług|-a 48 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 3 summary <streścić ~NOM:vn
cynk 13 zinc; (informal) a tip-off
kalkulator 50 calculator
maleńki 11 tiny <mały
cham|-stwo 15 boorishness <cham ~SFX:stwo
moderator 29 moderator
zdesperowany 0 desperate
ospa 5 chickenpox (in full: ospa wietrzna); smallpox (ospa prawdziwa)
weterynarz 36 vet
wokal 54 vocals
kurek 20 tap; cock (of a gun)
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
s-|pód|-nica 24 skirt <spód #||thing
męka 689 torment
iron|-iczny 0 ironic <ironia ~INTL:yczny
Gniezno 599 Gniezno (the first capital of Poland)
orgazm 4 orgasm
sznur 50 rope, string
za-|nie-|dba|-nie 3 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 3 approximation <przybliżyć ~NOM:vn
aktor|-stwo 15 acting <aktor ~SFX:stwo
przy-|spieszać 7 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 86 to edit
pochłonąć 96 to absorb, engross; to swallow up =pochłaniać
po-|żąda|-nie 3 desire, lust <pożądać ~NOM:vn
hodować 12 to breed, to grow =wyhodować
ob-|darz|-yć 14 to bestow (on somebody), endow <darzyć =obdarzać #all over
sushi 37 sushi
praw|-o-|rząd|-n|-ość 9 the rule of law <praworządny ~SFX:osc
ćwierć 9 quarter, one fourth
mrówka 1 ant
z-|mrok 13 nightfall <mrok #done
przejrzysty 109 clear, transparent
przebacz|-enie 3 forgiveness <przebaczyć ~NOM:vn
zbroj|-a 185 armour (a suit of) #gear, armour
ewidencja 2 register, records
po-|kus|-a 5 temptation <kusić ~NOM:zero #(faded)|tempt
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
za-|o-|patrzyć 14 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
przeciw-|stawić 44 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 52 to soothe, ease <łagodzić =łagodzić #done
po-|krew|-ny 0 related, akin <krewny #along|blood|of …
szczupły 143 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
jagielloński 11 Jagiellonian (a royal family; the university in Kraków)
osioł 735 donkey; ass, idiot
szal|-eniec 398 madman <szalony #mad|one who
konkret 8 hard fact, specific detail
bó|-stwo 15 deity <bóg ~SFX:stwo
profil|-owy 0 profile (zdjęcie profilowe: profile picture) <profil ~ADJ:owy
śmiały 890 bold, daring
dok 13 dock
Sztokholm 4 Stockholm
hamburger 362 hamburger
herba|t|-ka 1 (cup of) tea <herbata ~DIM:fn
bank|-ier 29 banker <bank #bank|one who
dojrzewa|-nie 3 puberty; ripening <dojrzewać ~NOM:vn
gimnastyka 22 gymnastics, exercise
śnież|-ka 1 snowball <śnieg ~SFX:owka #snow|thing
prze-|kształc|-ać 7 to transform, to convert, to turn (into: w) <przekształcić =przekształcić ~ASP:ipf #||keep …ing
nałóg 205 addiction, bad habit
komplikacja 2 complication
profilaktyka 22 prevention (of disease)
szkoc|-ki 11 Scottish <Szkocja ~ADJ:ski
obraz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 1 skirmish
po-|da|-ż 72 supply (in economics) <podać #to||(noun)
po-|krzywdz|-ony 45 wronged; (the) injured party <pokrzywdzić ~PART:ny #done|harm
cerkiew 364 Orthodox church
czu|-ły 128 tender; sensitive <czuć #|…-ed
arkusz 60 sheet (of paper)
rabin 53 rabbi
wiewiórka 1 squirrel
serdecz|-ny 6 warm, hearty <serce ~ADJ:ny
prze-|spać 802 to sleep through; (się) to have a sleep; to sleep (with: z; informal) <spać #through
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 85 to permit, to allow <zezwolić =zezwolić
drażnić 258 to irritate; to tease
wy-|płacać 7 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 41 racist <rasa ~INTL:ista
argument|-acja 2 reasoning, arguments <argument ~INTL:cja
wokalistka 1 singer, vocalist (a woman)
rewanż 61 return match; return favour
na-|piąć 235 to tighten, tense <piąć =napinać #|stretch
za-|łapać 348 to catch on (informal) <łapać #(faded)
kogut 645 cockerel, rooster
rekompensata 19 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ić #active|make
nie-|wydol|-ność 9 failure (of an organ) #not|cope
ob-|ciążyć 14 to load, burden; to charge <ciążyć =obciążać #all over
pingwin 67 penguin
wściek|-ł|-ość 9 fury <wściekły ~SFX:osc
przewyższać 132 to exceed, surpass =przewyższyć
w-|skoczyć 110 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 9 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
walor 26 merit, virtue (of a thing)
o-|mów|-ienie 3 discussion <omówić ~NOM:vn
po-|ciesz|-ać 17 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf #||keep …ing
bystry 296 sharp, quick-witted; swift (of a river)
królewna 199 princess, king’s daughter <król
skocz|-nia 31 ski jump (the hill) <skok ~SFX:place
trój|-ca 24 trinity #three|(noun)
mail|-owy 0 email (adres mailowy) <mail ~ADJ:owy
słon|-ko 56 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 14 to dip, immerse =zanurzać
atrakc|-yjn|-ość 9 attractiveness <atrakcyjny ~SFX:osc
konsul 95 consul
przy-|słowi|-e 809 proverb <słowo #close by|word
za-|boleć 976 to hurt, to ache <boleć =boleć #starting
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
po-|zdrow|-ić 182 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
polec 450 to fall, be killed (in battle)
Holender 403 Dutchman
ziom 1010 mate, bro (slang)
sód 70 sodium
felieton 4 column (in a newspaper)
wy-|trwa|-ł|-ość 9 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-cz|-y 21 deadly, killer <zabójca #to death|a beating|one who|(adjective)
medytacja 2 meditation
luster|-ko 56 small mirror <lustro ~DIM:fn
pokora 233 humility
po-|lep|-sz|-yć 14 to improve <lepszy =polepszać ~VRB:ić #make
wspin|-aczka 1 climbing <wspinać ~NOM:ek #climb|(noun)
s-|chud|-nąć 333 to lose weight <chudnąć =chudnąć ~ASP:pf
praw|-dz|-iw|-ość 9 truth, genuineness <prawdziwy ~SFX:osc
sosna 474 pine, pine tree
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
Małopolska 22 Lesser Poland (the region around Kraków)
bankru|-ctwo 15 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 69 to adapt, to adjust (to: do) <dostosować =dostosować ~ASP:ipf
cesar|-stwo 15 empire <cesarz ~SFX:stwo
psychopata 102 psychopath
recykling 13 recycling
antysemityzm 4 anti-Semitism
od-|śwież|-yć 14 to refresh, freshen up <świeży =odświeżać ~VRB:ić #again
drgać 76 to tremble, vibrate =drgnąć
scenarzysta 41 screenwriter <scenariusz
po-|chów|-ek 23 burial <pochować ~NOM:ek
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 2 degradation; demotion
znamię 278 birthmark; mark, stigma (bookish)
ekspresja 2 expression
nie-|wiad|-om|-a 155 unknown (quantity) <niewiadomy
szyld 30 shop sign, signboard
ucisk 13 pressure; oppression
wrota 948 gates (large)
kelner 29 waiter
po-|szerz|-ać 7 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf #||keep …ing
gardzić 212 to despise =wzgardzić
dziedzic 103 heir; squire
guru 314 guru
s-|po-|krew|-n|-iony 45 related (by blood) <pokrewny ~PART:ny #together|along|blood|of …|…-ed
spontaniczny 0 spontaneous
prze-|słuchać 32 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
oznajmić 39 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
wtrącać 25 to throw in (a remark); (się) to interfere =wtrącić
separ|-acja 2 separation (of a couple) <separować ~INTL:cja
z-|wołać 32 to call together, convene <wołać =zwoływać #together
prze-|wid|-ywa|-nie 3 prediction, forecast <przewidywać ~NOM:vn
pod-|wład|-ny 169 subordinate <władza ~NPFX:place #under|power|of …
głęb|-ia 31 depth, the deep <głęboki #|(noun)
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
jeż 173 hedgehog
za-|klę|-cie 33 spell <zakląć ~NOM:vn
lok|-ator 29 tenant, resident <lokować #|one who
peron 4 platform (at a station)
z-|nik|-omy 0 negligible, very small (of a chance, an amount) <znikać #||(adjective)
gęś 394 goose
dreszcz 84 shiver
haker 29 hacker
labirynt 8 maze, labyrinth
inwigilacja 2 surveillance
kombinezon 4 overalls; space suit, wetsuit
nurk|-ować 46 to dive <nurek =zanurkować ~VRB:ować
utknąć 82 to get stuck
fach 73 trade, profession
stek 865 steak
szantaż 84 blackmail
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
ptasz|-ek 121 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 18 reader (the device) <czytać ~SFX:nik
bak 18 petrol tank
roz-|puścić 78 to dissolve, melt (something); to let down (one’s hair); to spoil (a child); (się) to dissolve, melt <puścić =rozpuszczać #apart
prze-|pust|-ka 1 pass, permit <przepuścić ~NOM:ek
chc|-iw|-ość 9 greed <chciwy ~SFX:osc
przejażdż|-ka 1 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
pazur 50 claw
s-|przeciw|-ić 183 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
burta 19 side (of a ship)
bania 31 round vessel, bulge; (do bani) rubbish, no good (informal)
po-|jedna|-nie 3 reconciliation <pojednać ~NOM:vn
roz-|walać 17 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 140 poker (the card game)
w-|płacić 59 to pay in <płacić =wpłacać
kształc|-ić 200 to educate, train <kształt =wykształcić #|(verb)
współ|rzęd|-na 209 coordinate #co-|row|of …
rdzen|-ny 6 native, indigenous <rdzeń ~ADJ:ny
boks|-er 29 boxer <boks #|one who
po-|ślad|-ek 20 buttock <ślad #behind||thing
kryminał 38 crime novel, crime film; prison (informal)
z-|rujn|-ować 10 to ruin, wreck <rujnować =rujnować #done
kroić 417 to cut, to slice =pokroić
wykraczać 17 to go beyond (poza)
olbrzym 53 giant
prezenter 29 presenter (TV, radio)
fuzja 2 merger, fusion
s-|płat|-a 19 repayment <spłacić ~NOM:zero
po-|grzebać 146 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
aluminium 51 aluminium
czworo 252 four (children, or a mixed group)
molestowanie 326 harassment, molestation
s-|kurcz 84 cramp; contraction <skurczyć ~NOM:zero #done|shrink
ob-|jawiać 17 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 4 line (of a poem)
Hel 54 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
optym|-ist|-yczny 6 optimistic <optymista ~INTL:yczny
papryka 22 pepper (the vegetable); paprika
wizyt|-ówka 1 business card <wizyta ~SFX:owka #visit|thing
pędzić 137 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 3 bleeding <krwawić ~NOM:vn
próżny 6 vain; empty
po-|budzić 52 to stimulate <budzić =pobudzać #(faded)
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
prać 792 to wash (clothes) =wyprać
nie-|toler|-ancja 2 intolerance <tolerancja ~ADJ:neg
od-|zysk|-iwać 111 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
tchórz 103 coward
ryb|-a|-cki 11 fishing, fisherman’s <rybak ~ADJ:ski
od-|lecieć 240 to fly away, to take off <lecieć =odlatywać
recepcja 2 reception (desk)
roz-|myślać 25 to ponder <myśleć #in all directions
wiedźm|-in 53 witcher (in the books of Andrzej Sapkowski) <wiedźma #witch|one who
wy-|rywać 7 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 7 to use up, to consume; to wear out <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 730 lead (the metal)
strzał|-ka 1 arrow (the sign); dart <strzała ~DIM:fn
asfalt 8 asphalt
nie-|wy-|starcz|-ający 21 insufficient <wystarczający ~ADJ:neg
arsenał 38 arsenal
prestiż 84 prestige
nie-|sprawiedliw|-ość 9 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 47 unpleasant <miły ~ADJ:neg
leś|-nictwo 15 forestry <las ~SFX:stwo
dynia 170 pumpkin
otwar|-t|-ość 9 openness <otwarty ~SFX:osc
nękać 7 to plague, harass
bliźn|-i 513 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 12 to qualify, to classify =zakwalifikować
u-|god|-a 107 settlement (out of court) <godzić ~NOM:zero #done|reconcile
do-|radz|-ić 384 to advise <radzić =doradzać #to someone
wierzchołek 20 top, peak; vertex <wierzch
sznur|-ek 20 string, cord <sznur ~DIM:m
chips 147 crisp, potato chip
za-|pan|-ować 81 to set in, to begin to reign; to get under control <panować #start
o-|strzec 304 to warn (of: przed) <strzec =ostrzegać #(faded)
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
nie-|wiedz|-a 164 ignorance <wiedza ~ADJ:neg
syndrom 4 syndrome
za-|rządz|-ić 52 to order, to decree <rządzić =zarządzać #done
ulubi|-eniec 231 favourite, pet <ulubiony #be fond of|one who
zanikać 17 to fade away, disappear =zaniknąć
drżeć 572 to tremble, to shiver =zadrżeć
estetycz|-ny 6 aesthetic, pleasing to the eye <estetyka ~ADJ:ny
za-|wieźć 272 to take, drive (to a place) <wieźć =zawozić #to a place
marynarz 36 sailor
Oslo 37 Oslo
bab|-eczka 1 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
o-|świadcz|-ać 132 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf #||keep …ing
za-|stęp|-stwo 15 substitution; stand-in <zastąpić ~SFX:stwo
kruch|-y 312 fragile, brittle; crumbly, crisp <kruszyć
folder 26 folder; brochure
ceramika 22 pottery, ceramics
pedagogika 22 pedagogy
akwarium 51 aquarium, fish tank
Luksemburg 18 Luxembourg
komin|-ek 20 fireplace <komin ~DIM:m
bukiet 8 bouquet
buz|-iak 62 kiss (informal) <buzia #|thing
kler 26 the clergy (often contemptuous)
prze-|lecieć 339 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 97 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 46 to manage, to run (a farm) <gospodarz ~VRB:ować
do-|płat|-a 19 extra charge; subsidy <dopłacić ~NOM:zero
zdechnąć 144 to die (of an animal) =zdychać
tajski 11 Thai
kawaleria 2 cavalry
ekspres 4 coffee machine; express (train)
rubel 470 rouble
kanaliz|-acja 2 sewers, plumbing <kanał ~INTL:cja
bocz|-ek 23 bacon <bok ~DIM:m
przy-|wiąza|-nie 3 attachment <przywiązać ~NOM:vn
s-|puścić 78 to lower, drop; to let out; to flush <puścić =spuszczać #down
hipokryta 102 hypocrite
wyśmienity 118 excellent, exquisite
w-|płat|-a 19 payment (into an account) <wpłacić #in
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 3 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 114 customs duty
precedens 4 precedent
elektr|-yka 22 the electrics, wiring; electrical engineering <elektryk ~INTL:yka #electric
łopata 19 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
sztorm 4 storm (at sea)
niebios|-a 246 the heavens <niebo
implementacja 2 implementation
za-|top|-ić 44 to sink (a ship); to flood <topić =zatapiać #over
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 1 olive; baby oil <oliwa #olive|thing
bojkot 8 boycott
intelektualista 41 intellectual
import|-ować 12 to import <import ~VRB:ować
edytor 50 editor (a program for texts or pictures)
drabina 5 ladder
uporać 285 (się) to deal with, to cope with
umorzyć 207 to write off (a debt); to discontinue (proceedings) =umarzać
wy-|dźwięk 13 overall message, tone (of a text, an event) <dźwięk #out
czuj|-ny 6 watchful, vigilant <czuć ~ADJ:ny
bogac|-ić 294 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
chorwac|-ki 11 Croatian <Chorwacja ~ADJ:ski
astronauta 102 astronaut
siarka 1 sulphur
real|-izm 4 realism <realny ~INTL:ista
przełęcz 72 mountain pass
kosa 5 scythe; spit of sand
kort 8 (tennis) court
suweren 53 sovereign (whoever holds the power)
na-|wierzch|-nia 31 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
problematyczny 0 problematic <problem
grom 4 thunderbolt
orzesz|-ek 20 small nut, peanut <orzech ~DIM:m
u-|za-|sad|-n|-iać 7 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
równ|-ać 25 to level, to equate; (się) to equal <równy =zrównać #|(verb)
strajk|-ować 188 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 3 simplification <uprościć ~NOM:vn
relaks 4 relaxation
współ-|za-|łoż|-yciel 117 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
za-|nik 13 disappearance, loss (zanik pamięci: loss of memory) <zanikać ~NOM:zero #(faded)|fade
cent 216 cent
z-|jawić 183 (się) to turn up, to appear <jawić =zjawiać #done
wy-|prost|-ować 10 to straighten; (się) to straighten up <prostować =prostować #done|straight|make
encyklopedia 2 encyclopaedia
tęskn|-ota 19 longing, yearning (for: za) <tęsknić
karzeł 630 dwarf (offensive of a person)
o-|sądz|-ić 52 to judge <sądzić =osądzać #(faded)|judge|(verb)
dech 556 breath
Krzyż|-ak 16 Teutonic Knight <krzyż #cross|one with
ankiet|-owany 169 person polled, respondent <ankietować ~PART:ny #survey|…-ed
za-|palać 7 to light, to switch on; to have a smoke <zapalić =zapalić ~ASP:ipf #starting|burn
z-|nie-|chęc|-ić 59 to discourage; (się) to lose heart <niechęć =zniechęcać #make|not|willingness|(verb)
pion 4 vertical; department
pęknię|-cie 33 crack <pęknąć ~NOM:vn
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
smuc|-ić 852 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
częstochow|-ski 11 of Częstochowa <Częstochowa ~ADJ:ski
artyleria 2 artillery
panda 34 panda
szajs 4 rubbish, junk (informal)
rzemiosło 827 craft, trade
nawigacja 2 navigation; satnav
novum 51 novelty
na-|ładować 10 to load; to charge (a battery) <ładować =ładować ~ASP:pf
grad 30 hail
budow|-niczy 523 builder <budować #build|one who
respondent 43 respondent (in a survey)
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 3 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 91 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 3 acceleration <przyspieszyć ~NOM:vn
po-|ciesz|-yć 14 to comfort, to console, to cheer up <cieszyć =pocieszać #done
za-|świadcz|-enie 3 certificate <zaświadczyć ~NOM:vn
o-|sad|-nik 16 settler <osada ~SFX:nik
odnoś|-nik 18 reference, link <odnosić ~SFX:nik
materac 684 mattress
przywoływać 69 to call, summon; to bring to mind =przywołać
pionier 29 pioneer
ortografia 2 spelling
roz-|biór 77 partition (of a country: rozbiory Polski) <rozebrać ~NOM:zero
żniwo 15 harvest; toll
łowić 421 to catch, hunt; (ryby) to fish =złowić
obydwoje 259 both (a man and a woman)
par|-ówka 1 frankfurter, thin sausage <para #steam
z-|bocz|-e 90 slope, hillside <bok
billboard 30 billboard, hoarding
łazić 677 to traipse about; to climb, clamber
o-|cal|-eć 219 to survive, to be saved <cały #make||become
prze-|wijać 7 to rewind, to scroll; to change (a baby) <wić =przewinąć #over again
now|-o-|czes|-n|-ość 9 modernity <nowoczesny ~SFX:osc
po-|więk|-sz|-enie 3 enlargement <powiększyć ~NOM:vn
dyrektor|-ka 1 headmistress, director (a woman) <dyrektor ~SFX:fem
szop|-ka 1 nativity scene; farce <szopa ~DIM:fn
pycha 135 pride, conceit; (food) yum!
o-|lewać 35 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
wrona 5 crow
u-|zbierać 32 to collect, to save up (a certain amount) <zbierać #managing it
zasypiać 25 to fall asleep <zasnąć =zasnąć
mal|-eństwo 15 little one, baby <mały ~SFX:stwo
nieoczekiwany 0 unexpected <oczekiwać
za-|dup|-ie 68 the back of beyond, the middle of nowhere (vulgar) <dupa ~NPFX:place #behind|arse|place
za-|pis|-ek 23 note, jotting <zapisać ~NOM:ek
Alaska 1 Alaska
proceder 26 (shady) business, practice
dziecin|-ny 6 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 42 suicide (the person) <bić ~CMP:compound #self||killing
ekspertyza 5 expert’s report <ekspert
instalować 86 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
sikać 76 to pee (informal)
lotos 4 lotus
fascynować 153 to fascinate; (się) to be fascinated =zafascynować
szturm 4 storming, assault
struna 5 string (of an instrument)
ś-|ciskać 7 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
wy-|miot|-y 74 vomiting <wymiotować #out|throw
liturgia 2 liturgy
ząb|-ek 20 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 111 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
delegat 43 delegate
antologia 2 anthology
s-|chron 4 shelter, bunker <schronić ~NOM:zero
kred|-ka 1 crayon, coloured pencil <kreda ~DIM:fn
rzadk|-ość 9 rarity <rzadki ~SFX:osc
filologia 2 the study of a language and its literature (filologia polska: Polish studies)
szariat 8 sharia
potas 4 potassium
dialekt 8 dialect
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 117 saviour
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
szal 141 shawl, scarf
ufo 37 UFO
karnawał 38 carnival
za-|kwater|-owa|-nie 3 accommodation <zakwaterować ~NOM:vn
banalny 6 trite, commonplace; trivial, very easy
spec 103 expert, ace (informal)
bunt|-ownik 16 rebel <bunt ~SFX:nik
pobudzać 7 to stimulate =pobudzić
maksimum 51 maximum
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
krokodyl 264 crocodile
u-|prośc|-ić 78 to simplify <prosty =upraszczać ~VRB:ić #make
fauna 5 fauna, animals (of a region)
za-|czekać 100 to wait (for: na) <czekać #done
s-|późni|-ony 45 late, delayed <spóźnić ~PART:ny
szablon 4 template, stencil
za-|pak|-ować 10 to pack, wrap up <pakować =pakować #done
w-|kle|-ić 234 to paste in <kleić =wklejać #in
nietoperz 173 bat (the animal)
Bukareszt 8 Bucharest
osiemnaście 163 eighteen
roz-|mieszcz|-enie 3 distribution, layout <rozmieścić ~NOM:vn #around|place
po-|grom 4 pogrom; crushing defeat <pogromić #(faded)|thunder
symptom 4 symptom
tanc|-er|-ka 1 dancer (a woman) <tancerz ~SFX:fem
autentyczn|-ość 9 authenticity <autentyczny ~SFX:osc
admirał 168 admiral
gruźlica 24 tuberculosis
zwiedzić 52 to visit, to tour =zwiedzać
tuzin 64 dozen
ewidentny 0 evident, obvious
wy-|głasz|-ać 7 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf #||keep …ing
przyzwoit|-ość 9 decency <przyzwoity ~SFX:osc
restrukturyzacja 2 restructuring
piach 73 sand (informal) <piasek
pół|kula 79 hemisphere <kula ~CMP:number #half|sphere
przy-|wołać 32 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 14 to dress (a wound) <patrzeć =opatrywać #all around
szyj|-ka 1 neck (of a bottle) <szyja ~DIM:fn
wy-|zdrow|-ieć 219 to recover, get well <zdrowieć =zdrowieć #to the end
dziur|-ka 1 a little hole <dziura ~DIM:fn
za-|meldować 10 to report; to register (an address) <meldować =meldować ~ASP:pf
dyskoteka 22 disco
przed-|dzień 797 the day before, eve <dzień #before|day
dokładn|-ość 9 accuracy, precision <dokładny ~SFX:osc
roz-|liczyć 14 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
boj|-ówka 1 gang of thugs (political, or football fans); (bojówki) cargo trousers <bój
geometria 2 geometry
Azjat|-a 102 Asian (a man) <Azja
aglomeracja 2 conurbation, metropolitan area
nie-|zrozumia|-ły 47 incomprehensible <zrozumiały ~ADJ:neg
ob-|liczyć 14 to calculate, work out <liczyć =obliczać #all around
s-|chorz|-enie 3 ailment, condition <chory #done||(noun)
więzy 74 bonds, ties
marchew 416 carrot, carrots
za-|mroz|-ić 119 to freeze (something) <mrozić =zamrażać #all over
wizualizacja 2 visualisation
seksizm 4 sexism
góral 117 highlander <góra
pomysł|-o-|daw|-ca 42 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 1 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
absolwent|-ka 1 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 9 perfection <doskonały ~SFX:osc
admin 53 admin (of a website, informal)
kompetentny 6 competent
poprzedzić 52 to precede =poprzedzać
po-|gratulować 92 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 33 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 321 to grumble, whine; to dawdle
elektr|-yczn|-ość 9 electricity <elektryczny ~SFX:osc
u-|mar|-ły 917 dead person <umrzeć ~PART:ly #away|die|that has …
ulicz|-ka 1 lane, small street <ulica ~DIM:fn
pałka 1 club, truncheon
przykr|-ość 9 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 46 to stroll, go for a walk <spacer ~VRB:ować
nalegać 25 to insist, press
mentalny 0 mental
wz-|rusz|-ający 21 moving, touching <wzruszać ~PART:acy
Bangladesz 61 Bangladesh
wał|-ek 20 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 1 tissue, handkerchief <chustka ~DIM:fn
do-|gonić 94 to catch up with <gonić =doganiać #as far as
śledź 319 herring
Bałkany 74 the Balkans
obiec|-ujący 21 promising <obiecywać ~PART:acy
przy-|bliż|-ać 7 to bring closer; to explain, to outline <przybliżyć =przybliżyć ~ASP:ipf #||keep …ing
wy-|zw|-isko 63 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
sło|-ny 847 salty <sól ~ADJ:ny #salt
kant 8 edge; swindle (informal)
demonstr|-ant 43 demonstrator, protester <demonstrować #|one who
wiecz|-n|-ość 9 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, paving
z-|wari|-ować 81 to go mad, go crazy <wariować =wariować #done|mad|(verb)
tytoń 912 tobacco
rozstrzygnąć 87 to settle, to decide, to resolve =rozstrzygać
Irland|-czyk 16 Irishman <Irlandia ~SFX:inhab
wróżyć 172 to tell fortunes; to bode =powróżyć
żar 26 glow, heat, embers
wy-|żyw|-ienie 3 board, food <wyżywić ~NOM:vn
s-|płacać 7 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 3 passion, fondness
muszla 317 shell; toilet bowl
o-|słab|-iać 7 to weaken <osłabić =osłabić ~ASP:ipf #||keep …ing
cał|-o-|kształt 8 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 728 to rob <kraść =okradać #all over
szpik 13 (bone) marrow
u-|sprawiedliw|-ić 44 to justify, to excuse <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
szczekać 17 to bark =zaszczekać
bastion 4 bastion, stronghold
roz-|kwit 8 bloom, heyday <rozkwitnąć ~NOM:zero
wyprzeć 158 to oust; (się) to deny, disown =wypierać
wy-|daj|-ny 6 efficient, productive <wydać ~ADJ:ny
z-|martw|-ić 44 to worry, to upset <martwić =martwić ~ASP:pf
pielęgn|-acja 2 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
niania 435 nanny, childminder
kol|-ec 229 thorn, spike <kłuć
o-|świecić 59 to enlighten; to light up <świecić =oświecać #all around
Litwin 53 Lithuanian (a man) <Litwa
za-|budowa|-nie 3 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
wodza 164 command (pod wodzą: led by); (mostly plural) rein (na wodzy: in check)
bogacz 36 rich man <bogaty
za-|kręcić 59 to turn, to spin; to turn off (a tap) <kręcić =zakręcać #shut
paluszek 20 small finger (of a child); pretzel stick; (paluszki rybne) fish fingers <palec
teleskop 4 telescope
słow|-ny 6 reliable, true to one’s word; verbal <słowo ~ADJ:ny
łykać 25 to gulp, swallow =łyknąć
o-|bron|-n|-ość 9 defence (of a country) <obronny ~SFX:osc
dziedziniec 198 courtyard
archipelag 13 archipelago
posesja 2 property (house and grounds)
wieniec 198 wreath
trzeźwy 6 sober; clear-headed
tlen|-ek 23 oxide <tlen #oxygen|(noun)
ananas 147 pineapple
wir 26 whirl, whirlpool
pol|-sk|-ość 9 Polishness <polski ~SFX:osc
darz|-yć 300 to hold in (trust, affection); literally to gift with <dar #|(verb)
o-|dziedzicz|-yć 14 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 2 precision
ewolu|-ować 46 to evolve <ewolucja ~VRB:ować
nacja 2 nation (bookish)
trzy|-dziest|-y 80 thirtieth <trzydzieści
desperacja 2 desperation
Albania 2 Albania
pochłaniać 7 to absorb, engross; to swallow up =pochłonąć
dzban 64 jug, pitcher
po-|chód 70 march, procession <chodzić #along|walk
nie-|obecny 0 absent <obecny ~ADJ:neg
świr 896 nutter, weirdo (slang)
ohydny 6 hideous, disgusting
pod-|kreśl|-enie 3 underlining; emphasis <podkreślić ~NOM:vn
klej 61 glue
wy-|stroić 970 to dress (somebody) up; (się) to dress up <stroić #out
bocian 67 stork
nie-|dobry 166 bad, not good <dobry ~ADJ:neg
dziewi|-ctwo 15 virginity <dziewica ~SFX:stwo
step 4 steppe
śmiert|-eln|-ość 9 mortality, death rate <śmiertelny ~SFX:osc
kielich 171 goblet, chalice
syrop 4 syrup
uparty 118 stubborn
toksyna 5 toxin
heroina 5 heroin
dyskryminować 224 to discriminate against
akapit 8 paragraph
s-|tycz|-n|-ość 9 contact <styczny ~SFX:osc
nie-|przyjaciel 709 enemy <przyjaciel ~ADJ:neg
przy-|ląd|-ek 20 cape (of land) <ląd #close by|land|(noun)
dureń 573 fool, idiot
żuć 218 to chew (gum)
rozstrzygać 7 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
Dublin 64 Dublin
klap|-ka 1 small flap; flip-flop <klapa ~DIM:fn #flap|little
roz-|przestrzen|-ić 94 to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
Alpy 83 the Alps
świateł|-ko 56 (little) light <światło ~DIM:fn
po-|modlić 772 (się) to pray <modlić =modlić ~ASP:pf
multimedia 324 multimedia
pokład|-owy 0 on-board <pokład ~ADJ:owy
festyn 4 fête, open-air party
hindus|-ki 11 Hindu; Indian <Hindus ~ADJ:ski
fałsz 61 falsehood
uciążliwy 40 burdensome, tiresome
łoś 420 elk, moose
lawina 5 avalanche
Skandynawia 2 Scandinavia
doping 13 cheering; doping
na-|kręcać 35 to shoot (a film); to wind up (a clock) <nakręcić =nakręcić ~ASP:ipf
win|-o-|gron|-o 15 grape <wino ~CMP:compound #wine||cluster
plastyka 22 visual arts
przy-|łapać 146 to catch (in the act) <łapać #on
nagradzać 7 to reward, give a prize to <nagrodzić =nagrodzić
kon|-ik 62 little horse, pony <koń ~DIM:m
da|-tek 23 donation, contribution <dać ~NOM:ek
rum 4 rum
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
win|-nica 24 vineyard <wino #|thing
roz-|głoś|-nia 31 radio station <rozgłosić ~SFX:place #to many|voice|place for
form|-aln|-ość 9 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 66 to shock <szokować =szokować #done
u-|baw 4 a good laugh, great fun (informal) <ubawić ~NOM:zero #done|amuse
prze-|różny 6 all kinds of <różny #very
numer|-ek 20 ticket with a number (in a queue) <numer ~DIM:m
baśń 505 fairy tale
segregacja 2 segregation; sorting
Hamburg 18 Hamburg
ws-|trząs|-nąć 180 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 3 disgust <obrzydzić ~NOM:vn
brat|-anek 75 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 242 to come to hate <nienawidzić =nienawidzić ~ASP:pf
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|strasz|-yć 181 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 18 determinant, measure <wyznaczyć ~SFX:nik
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 10 to forge, falsify <fałszować =fałszować #done
z-|nie-|czul|-enie 3 anaesthetic <znieczulić ~NOM:vn
poufny 6 confidential
gad 311 reptile
zezwolić 457 to permit, to allow =zezwalać
plasować 153 (się) to rank, be placed
wz-|nies|-ienie 3 hill, rise <wznieść ~NOM:vn
nie-|uf|-n|-ość 9 distrust <nieufny ~SFX:osc
krw|-aw|-ić 263 to bleed <krwawy ~VRB:ić
za-|dziwi|-ający 21 amazing <zadziwiać ~PART:acy #done|surprise
grusz|-ka 1 pear <grusza ~DIM:fn
biust 88 bust, breasts
ocet 720 vinegar
prze-|dłuż|-ać 7 to extend, to prolong, to lengthen <przedłużyć =przedłużyć ~ASP:ipf #||keep …ing
sześćdziesiąt 226 sixty
jedn|-o-|roż|-ec 621 unicorn ~CMP:compound #one||horn
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 203 to cover (a distance), to go through =przebywać
kłopot|-liwy 40 awkward, troublesome <kłopot ~ADJ:liwy
osob|-ist|-ość 9 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 3 repetition <powtórzyć ~NOM:vn
ob-|liczać 7 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
laguna 5 lagoon
obrączka 1 wedding ring
intens|-ywn|-ość 9 intensity <intensywny ~SFX:osc
o-|szal|-eć 139 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować
krzyż|-yk 18 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
poniżać 7 to humiliate =poniżyć
skan 4 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
rzeź|-b|-ić 828 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
ob-|ciążać 7 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
wół 473 ox
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 100 to watch for a while <oglądać #a while
dziewięć|-dziesiąt|-y 65 ninetieth <dziewięćdziesiąt
s-|kojarzyć 14 to associate, to connect, to link <kojarzyć =kojarzyć ~ASP:pf
przezięb|-ienie 3 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 72 catch, prey; loot <zdobyć
ściema 5 hoax, a load of rubbish (slang)
ss|-ak 62 mammal <ssać #|thing
szach 221 check (in chess)
kajak 18 kayak
po-|rad|-nia 31 clinic, advice centre <poradzić ~SFX:place
gad|-ka 1 talk, chat (informal) <gadać ~NOM:ek
chłop|-czyk 187 little boy <chłopiec ~DIM:m #boy|little
za-|kopać 146 to bury <kopać =zakopywać #over
o-|sądz|-ać 7 to judge <osądzić =osądzić ~ASP:ipf #(faded)|judge|keep …ing
werdykt 8 verdict
za-|czerpnąć 87 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
funkcjon|-alny 0 functional <funkcja ~INTL:alny
czternaście 163 fourteen
po-|sypać 146 to sprinkle <sypać =posypywać #all over
paraf|-ianin 151 parishioner <parafia #|one who
rebelia 2 rebellion
zwierz|-ąt|-ko 56 little animal <zwierzę ~DIM:fn
siedemnaście 163 seventeen
western 4 western (the film)
cyn|-izm 4 cynicism <cyniczny ~INTL:ista
wapń 116 calcium
poc|-ić 759 (się) to sweat <pot =spocić #|(verb)
lajk 361 like (on social media)
telefon|-ia 2 telephony <telefon #|(noun)
sekret|-ny 6 secret <sekret ~ADJ:ny
ostatecz|-n|-ość 9 last resort; extreme <ostateczny ~SFX:osc #the last
sołtys 53 village head
sączyć 123 to sip; (się) to ooze
depozyt 8 deposit
ustaw|-o-|daw|-ca 42 legislator <ustawa ~CMP:compound #law||give
trzy|-na-|-st|-y 80 thirteenth <trzynaście
szminka 1 lipstick
u-|cisz|-yć 14 to silence, quieten <cisza =uciszać #make||(verb)
rozpraszać 7 to scatter, to disperse; to distract <rozproszyć =rozproszyć
cykl|-iczny 0 recurring, held at regular intervals <cykl ~INTL:yczny
dziwacz|-ny 6 bizarre, odd <dziwak ~ADJ:ny #odd person
fejk 175 a fake (slang)
szczot|-eczka 1 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 111 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 6 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 438 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 120 to achieve, accomplish <działać #done
s-|tłumić 44 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 14 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 44 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 208 to warm (something) up; (się) to warm up <grzać =rozgrzewać #starting
śliw|-ka 1 plum <śliwa ~DIM:fn
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 40 gracious, kind <łaska ~ADJ:aty #grace|full of …
apka 1 app (informal) <aplikacja
siostrz|-eniec 231 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 175 bruise <siny #blue|thing
bezpodstawny 0 groundless <podstawa
z-|walić 49 to knock down; to put (the blame) on (informal) <walić =zwalać #down
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
płat 337 slice, flake, lobe
tłok 18 crowd, crush; piston
nit|-ka 1 thread <nić ~DIM:fn
po-|dróż|-ny 169 traveller, passenger <podróż ~ADJ:ny
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 30 Grunwald (a village; the battle of 1410)
krąż|-enie 3 circulation <krążyć ~NOM:vn
prze-|skoczyć 110 to jump over; to skip <skoczyć =przeskakiwać #over
sarkastyczny 0 sarcastic
stoczyć 14 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 189 sticking plaster; slice
pał|-eczka 1 chopstick; drumstick; baton <pałka ~DIM:fn
dystrybutor 50 petrol pump; dispenser; distributor (a company)
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
Mediolan 4 Milan
ekstremista 41 extremist
nie-|aktu|-alny 0 out of date, no longer valid <aktualny ~ADJ:neg
ser|-nik 18 cheesecake <ser ~SFX:nik
ro|-ić 397 (się) to swarm, teem <rój #|(verb)
wy-|gasnąć 491 to expire; to die out <gasnąć =wygasać #to the end
Słowenia 2 Slovenia
polarny 0 polar
kra 315 ice floe
do-|pływ 4 tributary; inflow, supply <dopłynąć ~NOM:zero
s-|chod|-owy 0 of stairs, stair- <schody ~ADJ:owy #down|go
zasłonić 329 to cover, to block (a view) =zasłaniać
filharmonia 2 philharmonic, concert hall
proza 249 prose
chód 70 gait; walk; working order (na chodzie) <chodzić
Kaukaz 4 the Caucasus
mniema|-nie 3 opinion, belief (bookish) <mniemać ~NOM:vn
stanowczy 21 firm, decisive
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
Egipcj|-anin 151 Egyptian (a man) <Egipt ~SFX:inhab
soja 185 soya
poważa|-nie 3 respect, esteem; (Z poważaniem) Yours sincerely <poważać ~NOM:vn
szczepić 875 to vaccinate; to graft (a plant) =zaszczepić
podważyć 14 to call into question, undermine; to prise up =podważać
groza 249 horror, dread
s-|prost|-owa|-nie 3 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 119 to paralyse, to shock (electricity) =porażać
przydomek 338 nickname, byname
od-|kup|-ienie 3 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
łopat|-ka 1 shoulder blade; small spade, spatula <łopata ~DIM:fn
jednakowy 0 identical, the same
powikłanie 3 complication
bierzmowanie 3 confirmation (in the Catholic Church)
komik 16 comedian
kluska 1 dumpling, thick noodle
za-|opiek|-ować 244 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
irac|-ki 11 Iraqi <Irak ~ADJ:ski #Iraq
wy-|ciec 254 to leak out <ciec =wyciekać #out
kucyk 175 ponytail; pony
identyfikator 50 name badge, ID badge; identifier
krab 67 crab
łabędź 319 swan
patyk 18 stick, twig
błyskaw|-ica 24 flash of lightning <błyskać #|thing
mlecz|-ko 56 cleansing milk, lotion; (ptasie mleczko) chocolate-covered marshmallow <mleko ~DIM:fn
chwast 88 weed
siwy 0 grey (of hair)
macać 25 to feel, to touch (with the hands); to grope
miesza|-nina 5 mixture <mieszać #|(noun)
refren 4 chorus, refrain
u-|zależ|-n|-iać 17 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|śmiać 281 (się) to have a laugh <śmiać #a while
za-|pełn|-ić 39 to fill up <pełny =zapełniać ~VRB:ić #full
cement 8 cement
sekretariat 8 secretary’s office <sekretarz
po-|tocz|-ny 6 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
za-|szczepić 44 to vaccinate; to graft (a plant) <szczepić =szczepić ~ASP:pf
od-|twarz|-acz 60 player (for music or films) <odtwarzać ~SFX:tool
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 48 shipping, navigation <żeglować
sierść 9 fur, coat (of an animal)
dolegliwość 9 ailment, complaint <dolegać
do-|radz|-ać 85 to advise <doradzić =doradzić ~ASP:ipf #||keep …ing
zięć 482 son-in-law
granicz|-yć 256 to border (on: z) <granica #|(verb)
koordynować 12 to coordinate
chomik 62 hamster
mów|-ca 42 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrować 66 to frustrate <frustrować =frustrować ~ASP:pf
dramaturg 190 playwright <dramat
po-|z-|bywać 270 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 3 humiliation <upokorzyć ~NOM:vn
kałuża 24 puddle
za-|strasz|-yć 14 to intimidate <straszyć =zastraszać #for keeps
skorpion 67 scorpion
wz-|ruszyć 14 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
kurs|-ować 46 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 3 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 91 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 92 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 55 previous, prior <przed #(faded)|before|(adjective)
psychiatria 2 psychiatry
puzzle 154 jigsaw puzzle
czek 13 cheque
wrog|-ość 9 hostility <wrogi ~SFX:osc
cyniczny 0 cynical
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 7 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 3 exhaustion <wyczerpać ~NOM:vn
bąk 62 bumblebee (informal); horsefly; spinning top
przerastać 106 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerosnąć
spójn|-ość 9 coherence, cohesion <spójny ~SFX:osc
rodzynka 1 raisin
rekolekcje 154 retreat (days of prayer and sermons, mostly before Easter)
kle|-ić 640 to glue, to stick <klej =skleić #|(verb)
spiąć 856 to pin or clip together =spinać
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 48 gown, toga
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
aprobata 19 approval
pandemia 2 pandemic
zrzec 1019 (się) to renounce, give up =zrzekać
o-|gol|-ić 727 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 459 vice-chairman <przewodniczący #vice|chairman
poet|-ka 1 poet (a woman) <poeta ~SFX:fem
integralny 0 integral
eksplodować 153 to explode
szal|-ik 18 scarf <szal ~DIM:m
uniwersum 51 universe (of a film, of a series of books)
Meksyk|-anin 210 Mexican (a man) <Meksyk ~SFX:inhab
strych 73 attic, loft
wyluzować 10 to chill out (informal)
klamka 1 door handle
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
kasować 86 to validate (a ticket); to delete =skasować
podleg|-ły 47 subordinate <podlegać #|…-ed
trawić 161 to digest =strawić
bank|-o-|mat 8 cash machine, ATM <bank ~CMP:compound #||machine
wy-|łącz|-n|-ość 9 exclusive rights, exclusivity <wyłączny ~SFX:osc
konklawe 37 conclave (to elect a pope)
eksperyment|-ować 129 to experiment <eksperyment ~VRB:ować
bełkot 8 gibberish
klif 4 cliff
pchnąć 87 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
żarc|-ik 13 little joke <żart ~DIM:m
nie-|pełny 0 incomplete <pełny ~ADJ:neg
za-|nie-|dbać 32 to neglect <dbać =zaniedbywać #(faded)|not
domino 15 dominoes
od-|izolować 10 to isolate <izolować =izolować #away
nieprzewidywalny 0 unpredictable <przewidywać
umknąć 99 to escape, slip away =umykać
wrzeszczeć 136 to yell, scream =wrzasnąć
jednoczyć 123 to unite, to unify =zjednoczyć
od-|dział|-ywać 238 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
do-|rwać 302 to get hold of, get one’s hands on (informal) <rwać #as far as
s-|kusić 437 to tempt <kusić =kusić ~ASP:pf
astma 5 asthma
wrzeć 950 to boil; to seethe
od-|żyw|-iać 7 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf #||keep …ing
nie-|moralny 0 immoral <moralny ~ADJ:neg
wesz 926 louse
za-|ładować 10 to load <ładować =ładować #full
od-|puszczać 25 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 334 damp, moisture
dręczyć 71 to torment, haunt
Lizbona 5 Lisbon
za-|licz|-enie 3 pass, credit (at university) <zaliczyć ~NOM:vn
kontr-|wywiad 30 counter-intelligence <wywiad ~NPFX:degree #against|intelligence service
po-|słusz|-ny 6 obedient <słuchać ~ADJ:ny #after|listen
meteoryt 8 meteorite
radi|-o-|wóz 202 police car <radio ~CMP:compound #radio||vehicle
nasiono 15 seed
majonez 4 mayonnaise
u-|dogodn|-ienie 3 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 196 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
pryszcz 60 spot, pimple
roz-|mieścić 78 to place, distribute <mieścić =rozmieszczać #around|place
wodór 77 hydrogen <woda
w-|dech 73 breath in <wdychać ~NOM:zero
cylinder 189 cylinder; top hat
namiętn|-ość 9 passion <namiętny ~SFX:osc
od-|lot 8 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 17 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
po-|rozumieć 777 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
mus 4 mousse; (informal) a must, something you have to do
ws-|trząsać 7 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
eksponat 8 exhibit
kurtyna 5 curtain (in a theatre)
anatomia 2 anatomy
roz-|biór|-ka 1 demolition <rozebrać ~NOM:ek
wy-|gnać 32 to banish, drive out <gnać =wyganiać #|drive, chase
zrzeszenie 3 association
skreślić 49 to cross out =skreślać
u-|stanawiać 7 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 3 delusion
dat|-ować 105 to date (a letter, a find); (się) to date (from a time) <data ~VRB:ować
wachlarz 60 fan (held in the hand); range
namiar 26 (mostly plural, namiary) contact details, where to find somebody (informal)
obojętn|-ość 9 indifference <obojętny ~SFX:osc
Słowak 16 a Slovak
na-|dążać 25 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
barbarzyńca 42 barbarian
rekreacja 2 recreation
korepetycje 154 private lessons, tutoring
pod-|opiecz|-ny 169 person in one’s care <opieka ~ADJ:ny
latarka 1 torch, flashlight
najeźdźca 42 invader
z-|równ|-ać 32 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
tost 901 toast, toasted sandwich
niewyobrażalny 0 unimaginable <wyobrażać
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 65 sixtieth <sześćdziesiąt
sejf 4 safe
idiot|-yzm 4 idiocy <idiota ~INTL:ista
kondolencje 154 condolences
kleszcz 173 tick (the insect)
na-|rad|-a 34 meeting, conference (to decide something) <naradzić ~NOM:zero #(faded)|advice
wy-|promować 10 to promote <promować =promować ~ASP:pf
nowela 79 short story
nie-|daleki 11 near, not far off <daleki ~ADJ:neg
nieudacznik 16 loser, failure (a person) <udać
wesel|-ny 0 wedding <wesele ~ADJ:ny
roz-|baw|-ić 44 to amuse, make laugh <bawić =rozbawiać #starting
wiedźma 5 witch
adoracja 2 adoration
na-|bór 77 recruitment, intake <nabrać ~NOM:zero
pszenica 24 wheat
gałka 1 knob; scoop (of ice cream)
w-|leźć 489 to climb in, get in (informal) <leźć =włazić #in
pod-|po-|wiedzieć 762 to prompt, to suggest <powiedzieć =podpowiadać #secretly
koniunktura 27 economic situation, boom
zadowalać 17 to satisfy, to please <zadowolić =zadowolić
wy-|mar|-ły 47 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
łagodz|-ić 137 to soothe, ease <łagodny =złagodzić ~VRB:ić
Malbork 18 Malbork (the town with the great castle)
magnes 4 magnet
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
s-|paraliżować 10 to paralyse <paraliżować =paraliżować #done
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
nud|-y 74 boredom, a bore <nuda
modyfikować 12 to modify =zmodyfikować
Chorwat 43 Croat <Chorwacja
antyczny 0 ancient; antique
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 257 clear chicken soup
skorupa 5 shell, crust
sen|-ny 6 sleepy <sen ~ADJ:ny
za-|tonąć 145 to sink, to go down <tonąć =tonąć #(faded)|sink
baseball 357 baseball
wyzysk 13 exploitation <wyzyskać
trzysta 380 three hundred
dziw 4 wonder, marvel (nie dziw, że: no wonder that)
kinematografia 2 cinema, film-making
zakaźny 0 infectious
dyskretny 6 discreet
wysuwać 7 to pull out; to put forward =wysunąć
wybacz|-enie 3 forgiveness <wybaczyć ~NOM:vn
aneks 4 annex (to a contract); (aneks kuchenny) kitchenette
obuwie 68 footwear
s-|pód|-nicz|-ka 1 (short) skirt <spódnica ~DIM:fn
po-|ćwiczyć 91 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
tłumacz|-ka 1 translator, interpreter (woman) <tłumacz ~SFX:fem
przy-|zwyczaj|-ać 57 to accustom; (się) to get used (to: do) <przyzwyczaić =przyzwyczaić ~ASP:ipf #||keep …ing
zwinąć 96 to roll up; to pinch, steal (informal) =zwijać
perfekcja 2 perfection
ob-|służ|-yć 14 to serve (customers) <służyć =obsługiwać #all around
prze-|tworzyć 207 to process, to convert <tworzyć =przetwarzać #over again
molo 381 pier
teść 482 father-in-law
parapet 8 windowsill
grunt|-owny 6 thorough <grunt ~ADJ:ny
jen 67 yen
plansza 24 board (for a game); chart
barier|-ka 1 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wibracja 2 vibration
zwierz|-yna 5 game (wild animals) <zwierzę #|(noun)
czel|-n|-ość 9 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
karaoke 37 karaoke
reggae 37 reggae
zdezorientowany 0 confused, disoriented
pal|-acz 36 smoker <palić ~SFX:agent
testosteron 4 testosterone
wyłaniać 7 to select; (się) to emerge =wyłonić
s-|późn|-iać 17 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf #||keep …ing
zł|-oś|-liw|-ość 9 malice, spite; spiteful remark <złośliwy ~SFX:osc
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 3 distinction <rozróżnić ~NOM:vn
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
edukować 12 to educate
waza 5 soup tureen; large ornamental vase, urn (for flowers: wazon)
pędzel 178 paintbrush
zadość|uczyn|-ienie 3 compensation, redress <zadośćuczynić ~NOM:vn
śpiączka 1 coma <spać
rozbieżn|-ość 9 discrepancy <rozbieżny ~SFX:osc
profesja 2 profession
dogodny 6 convenient, suitable
krzyż|-ówka 1 crossword; crossroads; cross (between breeds) <krzyż #cross
pochylić 49 to bend, tilt; (się) to bend down, lean =pochylać
kłoda 107 log
wod|-o-|ciąg|-owy 0 water supply, water (pipe) <wodociąg ~ADJ:owy
u-|mówi|-ony 45 having an appointment; arranged, agreed <umówić ~PART:ny
król|-icz|-ek 121 bunny, little rabbit <królik ~DIM:m
obfity 118 abundant, plentiful
archeolog 355 archaeologist
dmuchać 7 to blow =dmuchnąć
życz|-liwy 40 kind, well-meaning <życzyć ~ADJ:liwy
krocz|-yć 123 to stride <krok #|(verb)
premedytacja 2 premeditation
mę|-sk|-ość 9 manliness, manhood <męski ~SFX:osc
Wieliczka 1 Wieliczka (the town with the salt mine)
golf|-owy 0 golf <golf ~ADJ:owy
za-|urocz|-yć 14 to enchant, charm <urok #done|charm|(verb)
skromn|-ość 9 modesty <skromny ~SFX:osc
pomp|-ka 1 (bicycle) pump; press-up <pompa ~DIM:fn
z-|nie-|chęc|-ać 17 to discourage; (się) to lose heart <zniechęcić =zniechęcić ~ASP:ipf #make|not|willingness|keep …ing
wdzięk 13 charm, grace
wy-|odrębn|-ić 39 to separate out, distinguish <odrębny ~VRB:ić #out
tarcz|-yca 24 thyroid <tarcza #shield|thing
komplikować 108 to complicate =skomplikować
głaz 4 boulder
śmietan|-ka 1 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
curry 37 curry
gestapo 37 Gestapo
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
trzon 4 shaft; core
wielbłąd 311 camel
demonstrować 12 to demonstrate =zademonstrować
boż|-o-|narodzeni|-owy 0 Christmas ~CMP:compound #God’s||birth
nie-|skutecz|-ny 0 ineffective <skuteczny ~ADJ:neg
ingerować 46 to interfere, to intervene
bigos 4 hunter’s stew (of cabbage and meat)
kolekcjon|-er 29 collector <kolekcja #|one who
weryfikować 12 to verify =zweryfikować
życz|-liw|-ość 9 kindness, goodwill <życzliwy ~SFX:osc
Florencja 2 Florence
kuna 5 marten; kuna (the old Croatian money)
genet|-yka 22 genetics <gen ~INTL:yka
typ|-ek 222 shady character (informal) <typ #|one who
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
ofiar|-ny 6 self-sacrificing; sacrificial <ofiara ~ADJ:ny #sacrifice
rozkosz 72 delight, bliss
peruka 22 wig
obe-|rwać 302 to tear off; to get hit (informal) <rwać =obrywać #off
politolog 190 political scientist
anonim|-ow|-ość 9 anonymity <anonimowy ~SFX:osc
swędzieć 872 to itch
hacz|-yk 18 (small) hook; catch, snag <hak ~DIM:m
funkcjon|-aln|-ość 9 functionality <funkcjonalny ~SFX:osc
transmitować 12 to broadcast, to transmit
łaźnia 31 public baths
kajdanki 125 handcuffs
filiżanka 1 cup (for tea, coffee)
wypierać 7 to oust; (się) to deny, disown =wyprzeć
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny #without|law
inicjał 38 initial (letter)
widły 933 pitchfork
leń 669 lazy person
mobiln|-ość 9 mobility <mobilny ~SFX:osc
graffiti 37 graffiti
kombi 37 estate car
stówa 5 a hundred (informal), a hundred-zloty note <sto
farmaceuta 102 pharmacist
żył|-ka 1 fishing line; small vein <żyła ~DIM:fn
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
orędzie 68 address (to the nation), message
nie-|od-|po-|wiedz|-ialny 0 irresponsible <odpowiedzialny ~ADJ:neg
stromy 0 steep
kaszub|-ski 11 Kashubian <Kaszuby ~ADJ:ski
konkurenc|-yjn|-ość 9 competitiveness <konkurencyjny ~SFX:osc
szczotka 1 brush
bez-|sil|-ny 6 powerless, helpless <siła ~ADJ:ny
kwadrans 664 quarter of an hour
drzem|-ka 1 nap <drzemać ~NOM:ek
wiśnia 31 (sour) cherry, cherry tree
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
broszura 27 brochure
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 7 to deprive (of something) <pozbawić =pozbawić
kreda 34 chalk
klasyfikować 12 to classify =sklasyfikować
zaległy 47 overdue
konstruować 86 to construct =skonstruować
ze-|mścić 1004 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 106 to astonish =zdumieć
wy-|ginię|-cie 33 extinction <wyginąć ~NOM:vn
sęk 18 knot (in wood); snag
aromat 8 aroma
gromada 34 group, bunch
stykać 17 (się) to touch, be in contact =zetknąć
łosoś 420 salmon
przed-|ostatni 55 last but one <ostatni #before|last
papuga 48 parrot
u-|doskonal|-ić 49 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 69 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 494 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
zoologiczny 0 zoological
dobr|-o-|czyn|-ny 0 charitable; beneficial <czynić ~CMP:compound #good||do
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 9 providence
rzeź|-b|-iarz 36 sculptor <rzeźba ~SFX:arz
pojmać 32 to capture, to seize (bookish)
wyjawić 44 to reveal, disclose =wyjawiać
u-|bez-|piecz|-yć 14 to insure <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
lilia 2 lily
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
przeciw-|stawiać 7 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
wy-|sypać 146 to spill, to tip out <sypać =wysypywać #out
gnić 597 to rot =zgnić
thriller 50 thriller
astronom 58 astronomer
włócznia 31 spear
przyrodni 55 half-, step- (of a brother or sister)
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 40 terrible, dreadful <straszyć ~ADJ:liwy
roz-|pal|-ić 49 to light (a fire) <palić =rozpalać #starting
wy-|równ|-ywać 69 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 15 fishing, fishery <ryba ~CMP:compound #fish||catch
kurort 8 holiday resort, spa
wyzwalać 7 to liberate, to free, to release <wyzwolić =wyzwolić
kołek 20 peg, stake
po-|lep|-sz|-enie 3 improvement <polepszyć ~NOM:vn
najem 431 renting, tenancy
pożyczać 7 to lend; to borrow (from: od) <pożyczyć =pożyczyć
archidiecezja 2 archdiocese <diecezja
za-|wstydz|-ić 52 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
konsorcjum 51 consortium
zbroj|-enie 3 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
Niem|-ka 1 German (woman) <Niemiec ~SFX:fem
na-|wróc|-enie 3 conversion (religious) <nawrócić ~NOM:vn
u-|warunk|-owa|-nie 3 condition, conditioning <uwarunkować ~NOM:vn
za-|baw|-ić 183 to entertain; to stay (for a time) <bawić =zabawiać #(faded)
brzydzić 295 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|ciel|-ać 7 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf #||keep …ing
roz-|luź|-n|-ić 39 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
rysa 5 scratch, crack
ekspedycja 2 expedition
gąbka 1 sponge
judo 37 judo
kilkoro 252 a few (children, or a mixed group) <kilka
lotto 37 the lottery
mate 37 mate (South American tea)
tsunami 37 tsunami
kołdra 352 duvet, quilt
prze-|mieśc|-ić 78 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 194 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 3 deviation <odchylić ~NOM:vn
kłódka 1 padlock
obfitować 159 to abound (in: w) <obfity
u-|nie-|waż|-n|-ić 39 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
s-|krac|-ać 7 to shorten, to cut short <skrócić =skrócić ~ASP:ipf #||keep …ing
nawiedzony 45 haunted; nuts (informal)
w-|ręcz|-ać 7 to hand over, to present <wręczyć =wręczyć ~ASP:ipf #||keep …ing
puder 408 powder (for the face, the skin)
starczać 28 to be enough, to last <starczyć =starczyć
topór 483 axe
trampek 121 canvas shoe, trainer
przy-|pis 4 footnote, note <przypisać ~NOM:zero #to|write
na-|bywać 7 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
termin|-arz 60 schedule, diary <termin #date|thing for
zaludnić 39 to populate =zaludniać
jaj|-ecz|-nica 24 scrambled eggs <jajko #||thing
u-|tonąć 145 to drown <tonąć =tonąć #(faded)
o-|grzać 208 to warm, to heat <grzać =ogrzewać
piętno 15 stigma, brand
wy-|twór 77 product, creation <wytworzyć ~NOM:zero
nonsens 4 nonsense <sens
plener 26 open air, outdoor location
dżentelmen 53 gentleman
dwukrotny 0 double, twofold
forsa 5 cash, dough (informal)
chłód 70 chill, coolness
specjal|-ist|-ka 1 specialist (a woman) <specjalista ~SFX:fem
furia 2 fury, rage
za-|ręcz|-yny 83 engagement (to be married) <zaręczyć #||(noun)
gniazd|-ko 56 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 48 synagogue
o-|kłam|-ywać 131 to lie to somebody <okłamać =okłamać ~ASP:ipf
opresja 2 a tight spot; oppression
o-|świetl|-ić 441 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
zakazić 119 to infect, to contaminate =zakażać
astronomia 2 astronomy
tar|-cie 33 friction <trzeć ~NOM:vn
po-|żał|-ować 81 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 19 lettuce
zdeterminowany 0 determined
godzin|-ka 1 an hour (said lightly) <godzina ~DIM:fn
solidarny 6 loyal to each other, showing solidarity
nie-|mały 47 considerable, no small <mały ~ADJ:neg
krawiec 124 tailor
hart 8 (hart ducha) fortitude, strength of mind
pod-|grzewać 7 to heat up <podgrzać =podgrzać ~ASP:ipf
przy-|śpieszyć 14 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
świetn|-ość 9 splendour <świetny ~SFX:osc
wy-|miot|-ować 108 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
zapiąć 235 to fasten, do up =zapinać
zwierz 251 beast, wild animal; game
licencjat 8 bachelor’s degree
wy-|ładować 10 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
nakłonić 94 to persuade, induce =nakłaniać
wchłonąć 96 to absorb, soak up =wchłaniać
sweter|-ek 20 (little) jumper, sweater <sweter ~DIM:m
zetknąć 82 to bring together; (się) to come into contact =stykać
wy-|schnąć 967 to dry up, to get dry <schnąć =schnąć #out
kłaniać 25 (się) to bow; to greet =ukłonić
koszmar|-ny 6 nightmarish, ghastly <koszmar ~ADJ:ny
zważać 25 to pay heed (to: na)
spierać 270 (się) to argue
żądz|-a 24 lust, craving <żądać
banan|-owy 0 banana <banan ~ADJ:owy
Hindus 53 Indian (a man from India)
hindus 53 Hindu
piżama 5 pyjamas
nieszczęsny 152 wretched, unfortunate
otucha 135 comfort, encouragement
o-|pal|-ić 49 (się) to get a tan <palić =opalać #all over
mnogi 220 multiple; plural (liczba mnoga)
za-|spokaj|-ać 7 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf #||keep …ing
pod-|po-|wiedź 177 hint, prompt <podpowiedzieć ~NOM:zero
za-|wiad|-om|-ić 44 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
prze-|ścier|-adło 114 sheet (on a bed) ~SFX:tool #over|spread
za-|nie-|czyśc|-ić 78 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
sprząt|-aczka 1 cleaner (woman) <sprzątać #|woman
symfonia 2 symphony
s-|pustosz|-yć 14 to lay waste, devastate <pustoszyć =pustoszyć #done
prze-|szuka|-nie 3 search <przeszukać ~NOM:vn
piszczeć 136 to squeak, to squeal =pisnąć
po-|bocz|-e 90 roadside, hard shoulder <bok #along
sandał 831 sandal
mędrz|-ec 688 wise man, sage <mądry #wise|one who
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 3 annulment <unieważnić ~NOM:vn
zawinąć 96 to wrap up; to roll up (one’s sleeves) =zawijać
pielęgnować 12 to nurse, to tend
sauna 5 sauna
jojo 37 yo-yo
przeciw-|ciało 370 antibody <ciało
kpić 652 to mock =zakpić
wydłużać 7 to lengthen, extend =wydłużyć
wy-|śmiać 208 to make fun of, to ridicule <śmiać =wyśmiewać #out
gorycz 72 bitterness <gorzki
owinąć 96 to wrap =owijać
router 50 router
przezroczysty 109 transparent, see-through
prze-|puścić 78 to let through; to miss (a chance) <puścić =przepuszczać #through
misa 5 large bowl, basin
nafta 19 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
noż|-yczk|-i 125 scissors <nożyce #knife|little
ob-|jawić 44 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
przy-|chyl|-ny 6 favourable, well-disposed <przychylić ~ADJ:alny
w-|kręcić 59 to screw in; (informal) to wind up <kręcić =wkręcać #in
przekon|-ujący 21 convincing <przekonywać ~PART:acy
ranczo 262 ranch
wy-|mieszać 32 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 139 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
brnąć 520 to wade, to trudge; to get in deeper (into: w)
musztarda 34 mustard
balans 186 balance
drwa 570 firewood
reprodukcja 2 reproduction, print
weterynar|-ia 2 veterinary medicine <weterynarz #|(noun)
odroczyć 14 to postpone, adjourn (formal) =odraczać
pełn|-o-|let|-ni 55 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 14 to overcome <zwyciężyć =przezwyciężać #through
sanatorium 51 sanatorium
budyń 524 blancmange, custard-like pudding
przy-|kuć 104 to rivet, catch (attention); to chain (to: do) <kuć =przykuwać #to
skrupuł 38 scruple
wy-|kształc|-ić 59 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
o-|klask|-i 330 applause <klaskać ~NOM:zero
wilkołak 62 werewolf <wilk
po-|czyn|-ić 94 to make (progress, arrangements; formal) <czynić #done
tłuc 898 to break, to smash (glass); to pound =stłuc
zastraszać 7 to intimidate =zastraszyć
buł|-eczka 1 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 9 antiquity <starożytny ~SFX:osc
notat|-nik 18 notebook <notatka ~SFX:nik #note
ton|-acja 2 key (in music); shade, tone (of colours) <ton ~INTL:cja
kelner|-ka 1 waitress <kelner ~SFX:fem
obserwatorium 51 observatory
po-|marzyć 91 to dream for a while <marzyć #a while
pogod|-ny 6 fine, sunny; cheerful <pogoda ~ADJ:ny
wić 201 (się) to wind, writhe
komponować 12 to compose =skomponować
cyfryzacja 2 digitisation <cyfra
wy-|syp|-ka 1 rash <wysypać ~NOM:ek #out|pour
ateizm 4 atheism
de-|nerw|-ujący 21 annoying <denerwować ~PART:acy
szeptać 880 to whisper =szepnąć
lin|-ka 1 thin rope, cable <lina ~DIM:fn
za-|żal|-enie 3 complaint <żalić #(faded)|complain|…-ing
Neapol 54 Naples
mania 2 mania
baran|-ek 121 lamb <baran ~DIM:m
alert 8 alert, warning
mikroskop 4 microscope
wzbogacać 7 to enrich; (się) to get rich =wzbogacić
Brazyl|-ijczyk 16 Brazilian (a man) <Brazylia ~SFX:inhab
przygnębi|-ający 21 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
pestka 1 pip, stone (of a fruit)
szorstki 11 rough, coarse
bandaż 502 bandage
fach|-owy 0 professional, expert <fach ~ADJ:owy
spinać 7 to pin or clip together =spiąć
atrament 8 ink
Kanad|-yjczyk 16 Canadian (a man) <Kanada ~SFX:inhab #Canada|one from
retoryczny 0 rhetorical
bujać 7 to rock, to swing; to tell stories, to fib =pobujać
nie-|by|-wa|-ły 47 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 7 to dissolve, melt (something); to let down (one’s hair); (się) to dissolve, melt =rozpuścić
prze-|szukać 32 to search (a place) <szukać =przeszukiwać #through
szept 8 whisper
od-|wiecz|-ny 6 age-old, eternal <wiek ~ADJ:ny #since|age
potwor|-ny 6 monstrous, horrible <potwór ~ADJ:ny
spuszczać 35 to lower; to let out; to flush =spuścić
na-|chyl|-ić 49 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
murawa 5 lawn, turf, pitch
burz|-yć 71 to demolish; to stir up <burza =zburzyć #|(verb)
kar|-alny 0 punishable <karać ~ADJ:alny
bezczeln|-ość 9 cheek, impudence <bezczelny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
fasol|-ka 1 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 567 to reach <sięgnąć =dosięgać #as far as
sierp 64 sickle
wy-|dech 73 breath out; exhaust <wydychać ~NOM:zero
wy-|nalaz|-ca 42 inventor <wynaleźć ~SFX:agent
za-|staw|-a 5 tableware, dinner service <zastawić ~NOM:zero #full|make stand|(noun)
Austr|-iak 16 Austrian (a man) <Austria ~SFX:inhab
ze-|pchnąć 87 to push off, push down <pchnąć =spychać #off
szpinak 13 spinach
chat|-ka 1 little hut <chata ~DIM:fn
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 47 immature, unripe <dojrzały ~ADJ:neg
w-|patr|-ywać 238 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 14 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)|borrow
od-|czuć 104 to feel, to sense <czuć =odczuwać #back
dojrzewać 17 to ripen, to mature <dojrzeć =dojrzeć
prze-|dawk|-ować 81 to overdose <dawkować #too much|dose
zwijać 7 to roll up =zwinąć
bliźniacz|-ka 1 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 3 disability, impairment
furtka 1 gate, garden gate
Norweg 436 Norwegian (a man) <Norwegia
kujawski 11 of Kujawy (a region north-west of Warsaw)
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
u-|pokarz|-ać 7 to humiliate <upokorzyć =upokorzyć ~ASP:ipf #||keep …ing
kapeć 627 slipper
gwint 8 thread (of a screw)
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
karnet 8 pass, season ticket
po-|rozumiewać 25 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
wegański 11 vegan
przełącz|-nik 18 switch <przełączać ~SFX:nik
mech 687 moss
sympozjum 51 symposium
prost|-o-|kąt 149 rectangle <kąt ~CMP:compound #straight||angle
para|sol|-ka 1 umbrella <parasol ~DIM:fn
jabłoń 122 apple tree
po-|pchnąć 87 to push, give a push <pchnąć =popychać #a little
śpieszyć 256 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
jedwab 622 silk
pogrążać 25 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążyć
za-|pragnąć 99 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
anegdota 19 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 3 explanation <objaśnić ~NOM:vn #make|clear
zwisać 17 to hang down, dangle
upierać 25 (się) to insist (on: przy) =uprzeć
manuskrypt 8 manuscript
opalać 7 (się) to sunbathe =opalić
wieśn|-iak 16 yokel, boor (contemptuous); peasant, villager (old-fashioned) <wieś ~SFX:inhab #village
zbyt|-ni 55 excessive <zbyt #|(adjective)
jaszczurka 1 lizard
zadziwiać 132 to astonish, amaze =zadziwić
mał|-o-|let|-ni 55 underage <lato ~CMP:compound #few||year|(adjective)
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
wy-|rost|-ek 20 appendix; teenage boy <wyrosnąć ~NOM:ek #out|grow|thing
o-|truć 104 to poison <truć =truć ~ASP:pf
przekora 233 contrariness, defiance
za-|sypać 146 to cover, to bury (in snow, questions) <sypać =zasypywać #all over
miliard|-er 29 billionaire <miliard #|one who
gips 4 plaster (cast)
z-|wlekać 270 to put off, to delay (with: z) <wlec #(faded)
podeszły 47 advanced (podeszły wiek: old age)
po-|chwal|-ać 101 to approve of <chwalić #(faded)|praise|(verb)
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
szopa 5 shed
zaprzeć 158 to brace; (się) to deny; to dig one’s heels in =zapierać
wy-|równa|-nie 3 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 23 abundance, comfort <dostać ~NOM:ek #enough|stand
wy-|czerp|-ujący 21 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 15 espionage <szpieg ~SFX:stwo
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
trąba 5 trumpet; trunk (of an elephant)
panik|-ować 112 to panic <panika =spanikować ~VRB:ować
za-|pał|-ka 1 match (to light a fire) <zapalić ~NOM:ek #starting|burn
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
pizz|-eria 2 pizzeria <pizza ~SFX:place #pizza|place for
ojczym 53 stepfather <ojciec
za-|tłocz|-ony 45 crowded <zatłoczyć ~PART:ny #full|crowd
nawiedzić 52 to strike (of a disaster); to haunt =nawiedzać
galaret|-ka 1 jelly <galareta ~DIM:fn
barszcz 84 beetroot soup, borscht
doić 561 to milk =wydoić
hurt 8 wholesale (trade in large amounts)
pływ|-ak 16 swimmer <pływać ~SFX:agent
jard 359 yard (91 cm)
safari 37 safari
kołnierz 60 collar
po-|grom|-ca 42 conqueror; tamer (of lions); (Pogromcy duchów) Ghostbusters <pogromić ~SFX:agent #(faded)|thunder|one who
prze-|pysz|-ny 6 delicious <pyszny #very
brunetka 1 brunette
wieprz 173 hog
chaot|-yczny 6 chaotic <chaos ~INTL:yczny
osłaniać 7 to shield <osłonić =osłonić
roz-|różn|-ić 39 to distinguish, tell apart <różnić =rozróżniać #apart
wy-|walać 25 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
za-|kłócić 59 to disturb, to disrupt <kłócić =zakłócać #done
trzy|let|-ni 55 three-year-old, three-year <lato ~CMP:number #three|year
prezydium 51 presidium
sceptyczny 0 sceptical
roze-|rwać 130 to tear apart; (się) to have some fun <rwać =rozrywać #apart
przynęta 19 bait
sarna 833 roe deer
u-|stabil|-izować 10 to stabilise <stabilizować =stabilizować ~ASP:pf
s-|pust 88 trigger <spuścić ~NOM:zero
wchłaniać 7 to absorb, soak up =wchłonąć
czuj|-n|-ość 9 vigilance <czujny ~SFX:osc
potknąć 82 (się) to stumble, to trip (over: o) =potykać
pier|-nik 18 gingerbread <pieprz #pepper|thing
pociecha 135 comfort, joy; kid (informal)
zgrabny 6 shapely; deft
napotykać 227 to come across, encounter =napotkać
ileż 618 how much, how many (with feeling)
u-|szczęśliw|-ić 44 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
od-|wieźć 272 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 582 jeans
walc 251 waltz
roz-|bro|-ić 157 to disarm; to defuse <broń =rozbrajać #un-||(verb)
wy-|palać 35 to burn out; to smoke; to fire (a gun) <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 491 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 90 foot (of a mountain) <noga #under|foot
wełna 5 wool
czar|-ować 46 to cast spells, to charm <czar =oczarować ~VRB:ować
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
konsekwentny 6 consistent
zaczepić 44 to hook, catch (on); to accost =zaczepiać
inwalidz|-ki 11 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
Kamil|-a 626 a woman’s name <Kamil
ryk 13 roar
po-|wiew 4 breath of wind <powiewać ~NOM:zero
rzecz|-nicz|-ka 1 spokeswoman <rzecznik ~SFX:fem #speech||female
wskrzesić 97 to bring back to life =wskrzeszać
na-|pełn|-ić 39 to fill <pełny =napełniać ~VRB:ić #full
milimetr 50 millimetre <metr
o-|skarż|-yciel 117 prosecutor, accuser <oskarżyć ~SFX:agent
dąć 555 to blow hard
cygaro 217 cigar
błękit 8 sky blue
od-|kręcić 59 to unscrew; to turn on (a tap) <kręcić =odkręcać #un-
narciarstwo 15 skiing
ze-|mdl|-eć 139 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
gong 13 gong
prze-|rosnąć 458 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerastać #over
ser|-ek 20 soft cheese <ser ~DIM:m
przymierzać 35 to try on; (się) to be about to =przymierzyć
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
sułtan 53 sultan
wymykać 17 (się) to slip out =wymknąć
cielesny 152 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
wierzba 5 willow
taryfa 5 tariff; (informal) taxi
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
rad|-ować 108 to gladden; (się) to rejoice <rad =uradować ~VRB:ić #glad|make
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
marmur 26 marble
o-|grzewać 7 to heat, to warm <ogrzać =ogrzać ~ASP:ipf
przełknąć 82 to swallow =przełykać
porcelana 5 porcelain, china
z-|jawiać 89 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
omen 4 omen
pikantny 6 spicy, hot
od-|suwać 35 to move away, to push aside <odsunąć =odsunąć ~ASP:ipf
brzytwa 250 (cut-throat) razor
gwizd|-ek 20 whistle <gwizdać ~NOM:ek
rój 98 swarm
straż|-a|-cki 11 fire brigade, fireman’s <strażak ~ADJ:ski
kieszonkowe 377 pocket money <kieszonka
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 26 bazaar, market
covid 540 Covid
tofu 37 tofu
kuchen|-ka 1 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|płakać 986 to burst into tears <płakać #starting
ketchup 4 ketchup
krwinka 1 blood cell <krew
Czarn|-o-|góra 27 Montenegro <góra ~CMP:compound #black||mountain
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 25 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 19 mint
siedem|-dziesiąt|-y 65 seventieth <siedemdziesiąt
pulpit 8 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
pięćset 308 five hundred
doświadcz|-alny 0 experimental <doświadczyć ~ADJ:ny #experience
zatkać 32 to block, plug =zatykać
u-|pokorz|-yć 14 to humiliate <pokora =upokarzać #make||(verb)
grosz|-ek 23 peas; polka dot <groch ~DIM:m
rujn|-ować 46 to ruin <ruina =zrujnować ~VRB:ować
na-|karmić 44 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 170 peach
do-|dzwonić 255 (się) to get through (on the phone) <dzwonić #as far as
flak 18 gut; (plural) tripe
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
Ryga 48 Riga
karnacja 2 complexion
maniera 27 mannerism; (maniery) manners
kopyto 134 hoof
nawiedzać 7 to strike (of a disaster); to haunt =nawiedzić
huśt|-awka 1 swing <huśtać ~SFX:tool #swing|thing for
s-|pragni|-ony 45 thirsty <pragnąć ~PART:ny #done|desire
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
arogan|-cki 11 arrogant <arogant ~ADJ:ski #arrogant
na-|brzeż|-e 90 quay, waterfront <brzeg ~NPFX:place #on|shore|(noun)
wy-|lat|-ywać 197 to fly out, take off <latać =wylecieć ~ASP:ipf #out
w-|płacać 7 to pay in <płacić =wpłacić
odżywczy 21 nutritional
za-|pach|-owy 0 scented <zapach ~ADJ:owy
Rumun 53 Romanian (a man) <Rumunia
jęczeć 136 to moan, groan =jęknąć
zbawić 44 to save, to redeem =zbawiać
za-|wieszać 7 to hang up; to suspend <zawiesić =zawiesić ~ASP:ipf
radioaktywny 0 radioactive
wy-|prać 963 to wash (clothes) <prać =prać ~ASP:pf
ogólnoświatowy 0 worldwide, global <światowy
mop 147 mop
ciekły 47 liquid
runąć 145 to collapse, come crashing down
oczywist|-ość 9 something obvious <oczywisty ~SFX:osc
meldować 108 to report; to register (an address) =zameldować
furgonetka 1 van
rzeź|-nik 16 butcher <rzeź ~SFX:nik
mogiła 115 grave (bookish)
łyżwa 250 ice skate
ze-|trzeć 1005 to wipe off, to rub out; to grate <trzeć =ścierać #off
zodiak 13 zodiac
mag|-ik 16 magician <magia #|one who
z-|wątpić 183 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 97 to put out, to switch off (a light) <gasić =gasić #done
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
drapać 387 to scratch =podrapać
zupełn|-ość 9 completeness (bookish); (w zupełności) entirely <zupełny ~SFX:osc
wywiesić 97 to hang out, put up (a notice) =wywieszać
przystojn|-iak 16 good-looking man (informal) <przystojny ~SFX:trait #handsome|one who
wy-|susz|-yć 14 to dry <suszyć =suszyć ~ASP:pf
Kore|-ańczyk 16 Korean (a man) <Korea ~SFX:inhab
len 668 flax; linen
przy-|należeć 136 to belong, to be a member (of: do) <należeć
pył|-ek 23 pollen; speck of dust <pył ~DIM:m
ultimatum 51 ultimatum
przyjaciel|-ski 11 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
strzel|-ba 5 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
o-|parz|-enie 3 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 116 comb
Szwajcar 29 Swiss (a man) <Szwajcaria
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
dolec 383 buck, dollar (informal) <dolar
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
kiszony 45 sour, pickled in brine
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
hydraulik 16 plumber
wotum 51 vote (of confidence)
gasnąć 588 to go out (of a light, a fire), to fade =zgasnąć
flet 8 flute
za-|licz|-ka 1 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 226 seventy
eksploatować 12 to exploit, to run (machines)
za-|gadać 120 to start talking to, chat up (informal); (się) to lose oneself in conversation <gadać #starting
braknąć 518 to be lacking, to run out =zabraknąć
lśni|-ący 21 gleaming, shiny <lśnić ~PART:acy
tajemny 6 secret, arcane
osiemdziesiąt 226 eighty
s-|fotograf|-ować 10 to photograph <fotografować =fotografować #done
przy-|wozić 346 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 36 carpenter, joiner <stół ~SFX:arz
dokuczać 563 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
kompas 4 compass
wrzód 70 ulcer, abscess
przepuszczać 7 to let through; to miss (a chance) =przepuścić
brona 5 harrow
kuć 660 to forge (iron); to cram (for an exam; informal) =wykuć
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
przy-|smak 13 delicacy, favourite food <smak
prze-|minąć 165 to pass, be over (bookish) <minąć =przemijać #through
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
kur|-ka 1 little hen; chanterelle <kura ~DIM:fn
u-|przedz|-ać 132 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf #||keep …ing
hospicjum 51 hospice
brac|-iszek 75 little brother <brat ~DIM:m #brother|little
wstyd|-liwy 40 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
po-|kaź|-ny 6 sizeable <pokazać ~ADJ:alny
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
rog|-al 814 croissant, crescent roll <róg #|(noun)
zwierciadło 114 mirror (literary)
farb|-ować 105 to dye <farba =ufarbować ~VRB:ować
od-|stawać 725 to stick out; to differ from the rest <stać #off
dobytek 23 belongings, worldly goods
nie-|log|-iczny 0 illogical <logiczny ~ADJ:neg
tost|-er 50 toaster <tost #|thing that
opęt|-any 0 possessed <opętać ~PART:ny
wiercić 200 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
przekładnia 31 gear, transmission
nie-|korzyść 9 (na niekorzyść) to the disadvantage of <korzyść ~ADJ:neg
miel|-ony 45 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 86 to fund; to treat (someone to) =ufundować
zderzyć 110 (się) to collide, to crash (with: z) =zderzać
prze-|prac|-ować 10 to work (for a time); to work through; (się) to overwork <pracować #through
mewa 5 seagull
hulaj|nog|-a 230 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
usprawnić 39 to improve, to make more efficient <sprawny =usprawniać
zakon|-nik 16 monk <zakon ~SFX:nik
hebrajski 11 Hebrew
błądz|-ić 212 to wander, go astray; to err <błąd =zabłądzić #|(verb)
żubr 140 bison (European)
odsłaniać 7 to uncover, to reveal, to unveil <odsłonić =odsłonić
z-|męcz|-yć 14 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
przeciwpożarowy 0 fire-fighting, fire-prevention <pożar
zdychać 76 to die, be dying (of an animal) =zdechnąć
ze-|stres|-ować 66 to stress somebody out; (się) to get stressed <stresować =stresować #done
raż|-ący 21 glaring, blatant <razić ~PART:acy
za-|radz|-ić 206 to remedy, to do something about (+ dative) <radzić #(faded)
od-|naw|-iać 7 to renew, to renovate <odnowić =odnowić ~ASP:ipf #||keep …ing
pytan|-ko 56 little question (informal) <pytanie ~DIM:fn
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
świerk 13 spruce
przy-|łącz|-ać 35 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf #||keep …ing
ogrod|-ni|-ctwo 15 gardening, horticulture <ogrodnik ~SFX:stwo
wór 483 sack
miot|-ła 266 broom <mieść #sweep|thing for
nurek 75 diver
bochenek 20 loaf
dziecię 127 child (old, literary; today dziecko)
wy-|po-|czą|-ć 962 to have a good rest =wypoczywać #to the end|(faded)|rest
nik|-ły 143 faint, slight, very small <niknąć ~PART:ly #fade|that has …
kuch|-ar|-ski 11 cookery <kucharz ~ADJ:ski
po-|kręcić 59 to turn, twist; to shake (one’s head) <kręcić =kręcić #a little
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
wielbić 936 to adore, to worship
zniewaga 48 insult
za-|twierdzać 7 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 291 Rus (the old East Slavic lands)
słab|-nąć 318 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
suwerenny 0 sovereign
liceal|-ista 41 secondary-school pupil <liceum #secondary school
nożyce 176 shears, large scissors <nóż
u-|lecz|-yć 14 to cure, to heal (bookish) <leczyć #done
lot|-nik 16 airman <lot ~SFX:nik
zainfekować 10 to infect
ubikacja 2 toilet
od-|notow|-ywać 722 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 9 passivity <bierny ~SFX:osc
karmel 54 caramel
trzy|-dziest|-ka 1 (number) thirty; thirtieth birthday <trzydzieści #||thing
bliźni|-acz|-y 21 twin <bliźniak
wspiąć 951 (się) to climb up =wspinać
teka 22 briefcase, portfolio
pieczarka 1 button mushroom
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
za-|marz|-nąć 239 to freeze (over) <marznąć =zamarzać #over
mdłości 686 nausea
cwany 545 crafty, sly (informal)
błazen 515 clown, fool
za-|imponować 81 to impress <imponować =imponować ~ASP:pf
inwalida 619 disabled person (dated, can offend; today osoba z niepełnosprawnością)
przymocować 10 to fix, fasten (to: do)
s-|poc|-ić 280 (się) to get sweaty <pocić =pocić #done
kuratorium 51 education office (of a region)
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 158 to wipe, to dry <trzeć =wycierać #off
usprawn|-ienie 3 improvement (making something work better) <usprawnić ~NOM:vn
groch 73 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
wydobyć 203 to extract, to get out; to mine =wydobywać
nie-|wy-|klucz|-ony 45 (niewykluczone, że …) it may well be that …, it cannot be ruled out <wykluczyć ~ADJ:neg #not|out|lock|…-ed
żółt|-ko 56 (egg) yolk <żółty #|thing
śwież|-ość 9 freshness <świeży ~SFX:osc
figa 48 fig
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 7 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 11 swimming <pływak ~ADJ:ski
wy-|nagrodzić 52 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
charyzmatyczny 0 charismatic
locha 135 sow
przeciw-|działać 17 to counteract, to prevent <działać #against
zenit 8 zenith
płaz 67 amphibian
manifest|-ować 46 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
meld|-unek 23 report; registration (of address) <meldować ~NOM:ek
pępek 20 navel, belly button
żyrafa 5 giraffe
spocząć 859 to rest, to sit down =spoczywać
Duń|-czyk 16 Dane <Dania ~SFX:inhab
pozorny 0 apparent, seeming
kos|-ić 223 to mow <kosa =skosić #|(verb)
po-|żreć 790 to devour <żreć =pożerać #to the end
drążyć 71 to hollow out; to keep probing =wydrążyć
Ślązak 16 Silesian (a man) <Śląsk
przyrządzać 35 to prepare, make (food) =przyrządzić
luk 13 hatch, hold (of a ship or a plane)
rzeź|-nia 31 slaughterhouse <rzeź ~SFX:place
Bułgar 29 Bulgarian (a man) <Bułgaria
karaluch 221 cockroach
sanie 832 sleigh, sledge
botaniczny 0 botanical
arbuz 64 watermelon
wy-|trwać 100 to hold out, to persevere (in: w) <trwać #to the end
protestan|-cki 11 Protestant <protestant ~ADJ:ski
na-|śmiewać 270 (się) to make fun (of: z) <śmiać #(faded)
tulipan 148 tulip
po-|żegn|-alny 0 farewell <pożegnać ~ADJ:ny #done|bless
szczypta 19 a pinch (of salt)
wymazać 959 to erase, rub out =wymazywać
rod|-owy 0 family, ancestral <ród ~ADJ:owy
kasj|-er 29 cashier <kasa #|one who
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
wymrzeć 282 to die out =wymierać
goić 397 (się) to heal =zagoić
mężatka 1 married woman <mąż
słoma 5 straw
pił|-eczka 1 little ball <piłka ~DIM:fn
głaskać 592 to stroke, pat =pogłaskać
rwać 824 to tear, to pluck =porwać
awokado 37 avocado
rugby 37 rugby
siku 37 wee (a child’s word: chcę siku, zrobić siku) <sikać
za-|apel|-ować 974 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
hawaj|-ski 11 Hawaiian <Hawaje ~ADJ:ski
mniemać 101 to believe, to suppose (bookish)
wy-|cier|-aczka 1 doormat; windscreen wiper <wycierać #off|rub|thing for
ukłon 4 bow (of the head or body); (in the plural) regards
szlaban 4 barrier; grounding (as a punishment)
Belg 187 Belgian (a man) <Belgia
wiesz|-ak 18 hanger, coat rack <wieszać #|thing
prze-|mijać 76 to pass, be fleeting (bookish) <mijać =przeminąć #through
policj|-ant|-ka 1 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 65 eightieth <osiemdziesiąt
wz-|burz|-yć 14 to agitate, outrage <burzyć =wzburzać #up
s-|tęp|-ić 44 to blunt <tępić #done
za-|chęc|-ający 21 encouraging, inviting <zachęcać ~PART:acy
po-|dążyć 110 to follow, to head (for) <dążyć =podążać #off|head for
szorty 74 shorts
rajstopy 83 tights
na-|trafić 704 to come across, to hit upon (na) <trafić =natrafiać #onto
za-|truć 104 to poison, to contaminate <truć =zatruwać #done
na-|dążyć 91 to keep up (with: za) <dążyć =nadążać
za-|baw|-iać 17 to entertain <zabawić =zabawić ~ASP:ipf #||keep …ing
w-|skak|-iwać 463 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
afgań|-ski 11 Afghan <Afganistan ~ADJ:ski
mgnienie 3 (w mgnieniu oka) in the blink of an eye
do-|równ|-ywać 197 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 1 (menstrual) period <miesiąc #month|thing
s-|kry|-ty 118 secretive <skryć ~PART:ny #done|cover, hide
u-|rywać 35 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
piask|-ownica 24 sandpit <piasek #|thing
po-|kroić 157 to cut up, to slice <kroić =kroić ~ASP:pf
lombard 30 pawnshop
Helsinki 125 Helsinki
po-|jeździć 769 to ride or drive for a while <jeździć #a while
apogeum 51 peak, height (of a crisis, of fame)
warmiński 11 of Warmia (a region in the north)
sygnaliz|-acja 2 signalling, signals; traffic lights <sygnalizować ~INTL:cja
o-|trzeć 158 to wipe away; to graze <trzeć =ocierać #away
kapać 409 to drip
gośc|-in|-n|-ość 9 hospitality <gościnny ~SFX:osc
gołąb|-ek 121 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
ocierać 17 to wipe away; to graze =otrzeć
otyły 128 obese <tyć
pasjon|-ować 159 to fascinate; (się) to be passionate about <pasja ~VRB:ować
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
wtrącić 59 to throw in (a remark); (się) to interfere =wtrącać
wegetarianin 151 vegetarian
wędka 1 fishing rod
przyrządzić 52 to prepare, make (food) =przyrządzać
powierzchowny 6 superficial
ode-|tch|-nąć 82 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
brokuł 38 broccoli
archeologia 2 archaeology
we-|pchnąć 87 to push in, stuff in <pchnąć =wpychać #in
przysiąc 808 to swear, to vow =przysięgać
za-|sil|-ić 49 to power, to supply, to feed <siła =zasilać #make||(verb)
śliski 11 slippery
łudzić 212 to delude; (się) to have illusions
rampa 5 ramp, loading platform
Żyd|-ówka 1 Jewish woman <Żyd ~SFX:fem #Jew|female
klaskać 638 to clap
po-|wierz|-ać 7 to entrust <powierzyć =powierzyć ~ASP:ipf #||keep …ing
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 44 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 63 pasture
miejsc|-ówka 1 seat reservation (on a train); (informal) a good spot, place <miejsce
za-|protest|-ować 92 to protest <protestować =protestować ~ASP:pf
skąpy 40 stingy; scanty
takt 8 tact; beat, bar (in music)
zwalać 25 to knock down; to put (the blame) on (informal) =zwalić
walec 229 cylinder; steamroller
szkl|-arnia 31 greenhouse <szkło ~SFX:place
wy-|kręcić 59 to unscrew, take out; to wring (out) <kręcić =wykręcać #out
prost|-ować 12 to straighten; to put right (an error) <prosty =wyprostować ~VRB:ić #straight|make
różdżka 1 wand
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 701 (się) to take revenge =zemścić
Karpaty 83 the Carpathians
roz-|jaśn|-ić 39 to brighten, lighten <jasny =rozjaśniać ~VRB:ić #make
morela 2 apricot
Kaszuby 83 Kashubia (the lake country near Gdańsk)
bież|-nia 31 running track; treadmill <bieg ~SFX:place
do-|równ|-ać 100 to equal, to match up to <równy =dorównywać #up to||(verb)
mrugać 17 to blink, to wink =mrugnąć
kichać 57 to sneeze =kichnąć
za-|skarż|-yć 14 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
hojny 6 generous
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
zaczepiać 7 to hook, catch (on); to accost =zaczepić
prze-|winąć 96 to rewind, to scroll; to change (a baby) <wić =przewijać #over again
siostrz|-enica 24 niece (a sister’s daughter) <siostra #sister|daughter of
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
aula 2 assembly hall
dziedziczny 0 hereditary
blondyn 53 blond man
rycz|-eć 136 to roar; to bawl <ryk #|(verb)
bufet 8 buffet, snack bar
obroża 164 (dog) collar
namiot|-owy 0 tent, for tents <namiot ~ADJ:owy
drwić 307 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 1 freezer <zamrażać ~SFX:tool
satysfakcjon|-ujący 21 satisfying <satysfakcjonować ~PART:acy
prze-|kręcić 59 to turn; to twist (words) <kręcić =przekręcać #past
prze-|giąć 235 to go too far (informal); to bend <giąć =przeginać #too much
pośmiewisko 63 laughing stock <śmiać
karawana 5 caravan (of camels), convoy
wy-|trzyma|-ły 128 tough, durable <wytrzymać #||…-ed
czesne 377 tuition fee
imbir 26 ginger
drwal 117 woodcutter, lumberjack
wy-|kąp|-ać 331 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 21 striking <uderzać ~PART:acy
rachu|-ba 5 calculation, count <rachunek ~SFX:ba #count|(noun)
liz|-ak 18 lollipop <lizać #|thing
do-|piln|-ować 81 to see to it, to make sure (it gets done) <pilnować #done
pasywny 6 passive
pieter 403 fright (informal; only in: mieć pietra, to be scared stiff)
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
klin 64 wedge; hair of the dog (a drink against a hangover, informal)
rozbój 98 robbery
u-|czu|-l|-enie 3 allergy <uczulić ~NOM:vn
po-|kłócić 280 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
Bratysława 5 Bratislava
mandarynka 1 mandarin, tangerine
wy-|czerpać 146 to exhaust, to use up <czerpać =wyczerpywać #to the end
zacisnąć 180 to tighten, clench =zaciskać
z-|bankrut|-ować 66 to go bankrupt <bankrutować =bankrutować #done
osobliwy 40 peculiar
interpunkcja 2 punctuation
posag 13 dowry
strugać 57 to whittle; to peel
srogi 478 severe, stern
o-|strzelać 32 to fire at, to shell <strzelać #all over
pościelić 783 to make (a bed) =ścielić
dyrygent 43 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
meteor 26 meteor
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
od-|śwież|-ać 236 to refresh, freshen up <odświeżyć =odświeżyć ~ASP:ipf #||keep …ing
mal|-ec 422 little boy, small child <mały ~SFX:agent
czkawka 1 hiccups
gniew|-ać 28 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
Andersen 58 Andersen (a surname)
s-|kłamać 348 to lie, tell lies <kłamać =kłamać ~ASP:pf
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
wejrzenie 3 look, glance (old word; od pierwszego wejrzenia: at first sight)
gwar 26 hubbub, hum of voices
po-|niż|-yć 14 to humiliate <niski =poniżać ~VRB:ić #make|low|make
pod-|palać 35 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
klacz 72 mare
stabil|-izować 12 to stabilise <stabilny =ustabilizować ~VRB:ować
żur|-ek 23 sour rye soup <żur ~DIM:m
Austral|-ijczyk 16 Australian (a man) <Australia ~SFX:inhab
wstręt|-ny 6 disgusting, nasty <wstręt ~ADJ:ny
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
płukać 758 to rinse =wypłukać
wy-|ssać 130 to suck out <ssać =wysysać
po-|bieg|-ać 120 to run for a while, go for a run <biegać #for a while||(verb)
Gabriel|-a 2 a woman’s name <Gabriel
sofa 5 sofa, couch
Szkot 43 Scot, Scotsman <Szkocja
Himalaje 225 the Himalayas
wz-|rusz|-enie 3 emotion, being moved <wzruszyć ~NOM:vn
migrena 5 migraine
za-|nie-|db|-ywać 131 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 12 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 46 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 1 blueberry; lingonberry
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
za-|gęśc|-ić 78 to thicken <gęsty =zagęszczać ~VRB:ić #make
prze-|drz|-eć 282 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głup|-iać 57 (się) to fool around <wygłupić =wygłupić ~ASP:ipf #||keep …ing
reklam|-ówka 1 plastic carrier bag; advert <reklama
wpychać 35 to push in, stuff in =wepchnąć
teraź|-n|-iejszy 138 present, current <teraz #||of …
zadzierać 25 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 21 exciting, thrilling <emocjonować ~PART:acy #emotion
jaskółka 1 swallow (bird)
zaciskać 17 to tighten, clench =zacisnąć
nakłaniać 35 to persuade, induce =nakłonić
za-|puścić 78 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
prasować 86 to iron =wyprasować
położna 209 midwife
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
pożerać 7 to devour =pożreć
za-|barw|-ienie 3 colouring, tint <barwa #slightly, over||(noun)
lemoniada 34 lemonade
po-|myśl|-ny 6 favourable, successful <myśl ~ADJ:ny #according to|thought
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
wy-|kańcz|-ać 7 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf #||keep …ing
syren|-ka 1 little mermaid <syrena ~DIM:fn
motel 54 motel
narc|-iarz 36 skier <narta ~SFX:arz
wklejać 35 to paste in =wkleić
z-|wy-|miot|-ować 81 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 199 gutter (on a roof)
szelki 125 braces (for trousers); harness (for a dog)
kiwi 37 kiwi fruit
roz-|wiać 208 to dispel (doubts); to blow away, scatter <wiać =rozwiewać #apart
konsultować 12 to consult =skonsultować
rozkosz|-ować 108 (się) to delight in, to revel in <rozkosz ~VRB:ować
literat 43 man of letters, writer
wy-|kreślić 49 to cross out; to plot <kreślić =wykreślać #out
cholesterol 54 cholesterol
popychać 7 to push, jostle =popchnąć
wazon 4 vase
zadyma 5 brawl, commotion (informal)
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|wol|-nic|-a 24 slave (a woman) <niewolnik
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 214 broad beans
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 14 to fry <smażyć =smażyć ~ASP:pf
pstrąg 62 trout
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
na-|biał 38 dairy products and eggs <biały #(faded)|white
po-|pytać 120 to ask around <pytać #one by one
roz-|dziel|-czy 21 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 7 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 14 to demolish, pull down <burzyć =wyburzać #to the end
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
melon 147 melon
niezauważony 45 unnoticed <zauważyć
chc|-iwy 40 greedy <chcieć #|(adjective)
rekrutować 12 to recruit =zrekrutować
pietruszka 1 parsley; parsley root
o-|świadcz|-yny 83 proposal (of marriage) <oświadczyć #||(noun)
fiasko 63 fiasco
połknąć 87 to swallow =połykać
modła 266 manner, fashion (na … modłę)
wy-|giąć 235 to bend (out of shape) <giąć =wyginać #out
migdał 38 almond
gąsienica 24 caterpillar
posiąść 778 to acquire, come to possess (bookish)
żen|-ić 1029 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 7 to commission, to assign, to order (work) <zlecić =zlecić
opętać 32 to possess (of a demon, an idea)
parz|-yć 71 to burn, to scald; to brew <para =oparzyć #steam|(verb)
agonia 2 death throes, the last moments before death
przy-|lot 8 arrival (by air) <przylecieć ~NOM:zero
Japon|-ka 1 Japanese (woman) <Japończyk ~SFX:fem
bałwan 67 snowman; blockhead
dekorować 12 to decorate =udekorować
za-|burz|-yć 14 to disturb, upset <burzyć =zaburzać #done
siedemset 841 seven hundred
przezwisko 63 nickname (mostly unkind)
kłuć 201 to prick, to sting; (się) to prick oneself =ukłuć
tęp|-ić 897 to stamp out, to fight (pests, faults); to blunt <tępy ~VRB:ić
sporadyczny 0 sporadic, occasional
keczup 4 ketchup
serwetka 1 napkin
goryl 264 gorilla
szach|-ownica 24 chessboard <szachy #|thing
prze-|chować 32 to store, to keep <chować =przechowywać #through|keep
pisk 13 squeal, squeak
rozpalać 35 to light (a fire) =rozpalić
prze-|brnąć 82 to wade through, to struggle through (przez) <brnąć #through
za-|prac|-ować 66 to earn, work for <pracować #gaining by it
pluszowy 0 plush (as in teddy bear)
praw|-o-|sław|-ie 68 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
zdumieć 1000 to astonish =zdumiewać
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
mól 700 clothes moth, food moth; (mól książkowy) bookworm
aptecz|-ka 1 first-aid kit <apteka ~DIM:fn
we-|jś|-ci|-ówka 1 ticket without a seat (in a theatre) <wejście
zalecić 59 to recommend, to advise =zalecać
po-|ślub|-ny 0 after the wedding (podróż poślubna: honeymoon) <ślub ~NPFX:time #after|wedding|of …
omlet 8 omelette
krasnoludek 354 dwarf (in fairy tales)
do-|ładować 10 to top up (a phone) <ładować =doładowywać #extra
porażać 17 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 90 yard, courtyard <dwór #by
kowboj 376 cowboy
węgl|-o-|wod|-an 4 carbohydrate <węgiel ~CMP:compound #carbon||water
tenis|-ista 41 tennis player <tenis ~INTL:ista
krów|-ka 1 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 91 to jump up <skoczyć =podskakiwać
u-|czu|-l|-ony 45 allergic (to: na); sensitive <uczulić ~PART:ny
wari|-ować 323 to go crazy, act crazy <wariat =zwariować ~VRB:ować #mad
bosy 0 barefoot
paranormalny 0 paranormal
wymknąć 82 (się) to slip out =wymykać
odgadnąć 239 to guess (rightly) =odgadywać
przy-|cisnąć 180 to press (down, against) <cisnąć =przyciskać #onto
prze-|sądz|-ić 242 to settle, to decide (the outcome) <sądzić =przesądzać #beforehand
rozgrzewać 17 to warm (something) up; (się) to warm up =rozgrzać
miar|-ka 1 measuring cup or tape <miara ~DIM:fn
wy-|kuć 104 to learn by heart, cram (informal); to forge <kuć =kuć #to the end
strzyk|-awka 1 syringe <strzykać ~SFX:tool #squirt|thing for
z-|gnić 156 to rot <gnić =gnić #done
manualny 0 manual
przy-|tul|-ny 6 cosy <przytulić ~ADJ:ny
tajfun 4 typhoon
macocha 135 stepmother
rozwaga 48 careful thought, prudence
cappuccino 37 cappuccino
zł|-o-|czyń|-ca 42 evildoer, criminal <czynić ~CMP:compound #evil||do
chrapać 367 to snore
o-|późn|-iać 7 to delay, to hold up <opóźnić =opóźnić ~ASP:ipf #||keep …ing
zwyknąć 144 to be in the habit (zwykł mawiać: he would often say; bookish)
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
tkać 101 to weave =utkać
przeciw-|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~NPFX:degree #|sun|(adjective)
broszka 1 brooch
zawładnąć 87 to take possession (of)
dzban|-ek 20 jug, pot (for tea or coffee) <dzban ~DIM:m
chlew 248 pigsty; (figurative) mess
sol|-ić 854 to salt <sól =posolić #|(verb)
zamarzać 17 to freeze (over) =zamarznąć
barbarzyń|-stwo 15 barbarity <barbarzyńca ~SFX:stwo
z|martwych|w-|stać 343 to rise from the dead <wstać #from|the dead|up|stand
zarażać 17 to infect; (się) to catch (an illness) <zarazić =zarazić
rod|-owity 65 native, born and bred <rodowy #birth, kin|(adjective)
dorsz 173 cod
śmiertel|-nik 16 mortal (a human being) <śmiertelny ~SFX:nik
mielić 192 to grind, to mince =zmielić
osłonić 329 to shield =osłaniać
gon|-iec 398 messenger; bishop (in chess) <gonić ~SFX:agent
wy-|przedać 964 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 7 to raise, to increase <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
hurt|-ownia 31 wholesaler’s, cash and carry <hurt ~SFX:place
zaraźliwy 40 contagious
wz-|ruszać 17 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
oznajmiać 132 to announce, declare =oznajmić
wy-|ginąć 145 to die out, become extinct <ginąć #to the end
narcyz 148 daffodil, narcissus; narcissist
pod-|szy|-wać 17 to line (a garment); (się) to pass oneself off as (somebody: pod) <podszyć =podszyć ~ASP:ipf #under|sew|keep …ing
szew|-c 883 shoemaker <szyć #sew|one who
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 156 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
glon 4 alga (mostly plural: glony)
odprężyć 14 (się) to relax, unwind =odprężać
mani|-ak 16 maniac, fanatic <mania #mania|one who
kołysać 649 to rock (somebody, something); (się) to rock, sway
światł|-ość 9 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 153 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
ośmiornica 24 octopus <osiem
imprez|-ować 112 to party <impreza ~VRB:ować
o-|grodzić 52 to fence, to fence in <grodzić =ogradzać #around
napełniać 7 to fill =napełnić
skowronek 121 lark
żeber|-ko 56 spare rib; little rib <żebro ~DIM:fn
prze-|sąd 30 superstition; prejudice <przesądzić ~NOM:zero #beforehand|judgement
pod-|słuch|-iwać 111 to eavesdrop on <podsłuchać =podsłuchać ~ASP:ipf
pamięt|-ny 6 memorable <pamięć ~ADJ:ny
owcz|-y 21 sheep’s <owca ~ADJ:animal #sheep|of …
deptać 557 to tread, trample =podeptać
u-|praw|-n|-iać 76 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult <konsultować =konsultować ~ASP:pf
formuł|-ować 86 to formulate, to word <formuła =sformułować ~VRB:ować
lokować 12 to place, to invest =ulokować
mundur|-ek 20 school uniform <mundur ~DIM:m
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
dziewięćdziesiąt 226 ninety
majestat 8 majesty
tuńczyk 62 tuna
ciec 533 to flow, to leak
knuć 201 to plot, scheme =uknuć
rekomendować 12 to recommend =zarekomendować
sześcioro 252 six (children, or a mixed group) <sześć
wy-|rzeź|-b|-ić 39 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
w-|liczyć 14 to include, to count in <liczyć =wliczać #in
od-|liczyć 14 to count off; to deduct <liczyć =odliczać #away
eksport|-ować 12 to export <eksport ~VRB:ować
prze-|lat|-ywać 197 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
za-|chwycić 59 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
toast 88 toast (to somebody’s health)
lęk|-ać 89 (się) to fear, dread (bookish) <lęk #|(verb)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 11 highlander’s, of the Polish highlands <góral ~ADJ:ski
namiętny 6 passionate
po-|błogosławić 44 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 565 to help out, to lend a hand <pomóc #up to
od-|budow|-ywać 69 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
pech|-owy 0 unlucky <pech ~ADJ:owy
desk|-o-|rol|-ka 1 skateboard <deska ~CMP:compound #board||roll
czesać 550 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 6 frosty <mróz ~ADJ:ny
klęczeć 136 to be kneeling
u-|giąć 235 to bend; (się) to give way <giąć =uginać #(faded)
kolej|-arz 36 railway worker <kolej ~SFX:arz #railway|one who
wy-|mier|-ać 76 to die out <wymrzeć =wymrzeć ~ASP:ipf #to the end|die|keep …ing
o-|chłodz|-ić 52 to cool; (się) to get colder <chłodzić =ochładzać #done
kisiel 360 thin fruit jelly, a starch dessert
po-|łykać 35 to swallow <łykać =połknąć #(faded)
chybić 44 to miss (a target) =chybiać
wy-|w-|nios|-k|-ować 66 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
Wietnam|-czyk 16 Vietnamese (a man) <Wietnam ~SFX:inhab
fartuch 171 apron
pleść 754 to weave, to braid; to babble =zapleść
czter|-dziest|-y 80 fortieth <czterdzieści
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
przebaczyć 14 to forgive =przebaczać
czterysta 380 four hundred
lataw|-iec 665 kite (the toy) <latać #fly|thing that
topnieć 899 to melt (of snow or ice) =stopnieć
roz-|czarow|-ywać 818 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
żebrać 1027 to beg
drzemać 571 to doze =zdrzemnąć
Zagrzeb 276 Zagreb
Rosjan|-ka 1 Russian (woman) <Rosjanin ~SFX:fem
roz-|praw|-ka 1 essay (at school) <rozprawa ~DIM:fn
ulżyć 460 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
statua 864 statue
kręt|-y 65 winding; devious <kręcić #turn
roz-|kwitać 76 to blossom, flourish <kwitnąć =rozkwitnąć #starting
hipoteka 22 mortgage
kawał|-ecz|-ek 20 little bit <kawałek ~DIM:m
skrzypek 75 violinist <skrzypce
wykrzykiwać 111 to shout out =wykrzyknąć
meduza 5 jellyfish
u-|szkadz|-ać 7 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf #||keep …ing
tankować 12 to fill up with petrol =zatankować
recesja 2 recession
Kaszub 53 Kashubian (a man) <Kaszuby
w-|dych|-ać 35 to breathe in, to inhale #in|breathe|(verb)
ślusarz 36 locksmith
zagorzały 128 ardent, staunch
flirtować 46 to flirt
całus 67 kiss <całować
łydka 1 calf (of the leg)
frustrować 159 to frustrate =sfrustrować
s-|krępować 10 to tie up; to hamper <krępować =krępować #done|tie up
izolatka 1 isolation room
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
sęp 67 vulture
przesiadywać 238 to sit for hours, hang out
wapno 15 lime (the mineral)
u-|praszcz|-ać 17 to simplify <uprościć =uprościć ~ASP:ipf #||keep …ing
za-|ład|-unek 23 loading <załadować #full|load|(noun)
nie-|dogodn|-ość 9 inconvenience <niedogodny ~SFX:osc
wstręt 8 disgust
zawiły 128 intricate, convoluted
prze-|ocz|-yć 14 to overlook <oko =przeoczać #past||(verb)
surów|-ka 1 raw vegetable salad <surowy #|thing
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
lokum 675 place to live, lodgings
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
pchła 266 flea
sam|-o-|lub|-ny 0 selfish <lubić ~CMP:compound #oneself||like
tłocz|-yć 71 (się) to crowd, to throng; to press, to pump <tłok #|(verb)
wzdychać 25 to sigh =westchnąć
u-|warunk|-ować 10 to condition, make dependent <warunek ~VRB:ować #make
cukinia 2 courgette, zucchini
wy-|biel|-ać 76 to whiten, to bleach <wybielić =wybielić ~ASP:ipf #||keep …ing
strzęp 4 shred, scrap
wy-|czuć 156 to sense, to feel, to detect <czuć =wyczuwać #out
w-|łazić 943 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 1007 to bend, fold <giąć =zginać #done
zł|-ośc|-ić 1014 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
u-|przedz|-ić 52 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
nie-|parz|-ysty 80 odd (of a number) <parzysty ~ADJ:neg
zapuszczać 25 to grow (a beard, one’s hair); to neglect =zapuścić
o-|ciepl|-ać 236 to warm; to insulate <ocieplić =ocieplić ~ASP:ipf #||keep …ing
zginać 7 to bend, fold =zgiąć
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
wnikliwy 40 penetrating, thorough
gwizdać 612 to whistle =zagwizdać
żal|-ić 1025 (się) to complain, to pour out one’s grief <żal #|(verb)
szczypce 879 pliers, tongs; claws (of a crab)
administrować 12 to administer, to manage
przeciekać 76 to leak =przeciec
holować 12 to tow
szarlotka 1 apple cake
małż 173 mussel, clam
piąć 747 (się) to climb (of plants, paths)
kamyk 18 pebble <kamień
tknąć 349 to touch (at all)
dziewiętnaście 163 nineteen
u-|satysfakcjon|-ować 10 to satisfy <satysfakcjonować =satysfakcjonować #done
ś-|cierać 7 to wipe off, to rub out; to grate <zetrzeć =zetrzeć ~ASP:ipf #off
dziw|-ak 16 eccentric, odd person <dziwny ~SFX:trait #odd|one who
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
gulasz 84 goulash
imitacja 2 imitation
stukać 17 to knock, to tap =stuknąć
sylaba 5 syllable
do-|pasow|-ywać 69 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
wędkarz 36 angler
stroić 417 to dress (somebody) up; to tune (an instrument); (się) to dress up
grzej|-nik 18 radiator, heater <grzać ~SFX:nik
łyknąć 99 to gulp, take a sip =łykać
Francuz|-ka 1 Frenchwoman <Francuz ~SFX:fem
chwil|-eczka 1 (just a) moment <chwilka ~DIM:fn
szes|-na-|-st|-y 80 sixteenth <szesnaście
parz|-ysty 80 even (of a number) <para ~ADJ:aty #pair|(adjective)
grzesz|-yć 401 to sin <grzech =zgrzeszyć #|(verb)
węgorz 173 eel
węch 73 sense of smell
łatw|-izna 113 something easy, a doddle <łatwy #|(noun)
rdza 164 rust
za-|pukać 120 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 342 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
wy-|czerp|-ywać 238 to exhaust, to use up <wyczerpać =wyczerpać ~ASP:ipf
wy-|gadać 32 to blurt out; (się) to let the cat out of the bag <gadać #out
o-|dzi|-ać 268 to clothe, to dress (formal) =odziewać #around|dress|(verb)
roz-|pięt|-ość 9 span, range <rozpiąć ~SFX:osc #apart|stretch
bez-|czyn|-ność 9 inactivity <bezczynny ~SFX:osc #without|act
Portugal|-czyk 16 Portuguese (a man) <Portugalia ~SFX:inhab
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 79 microwave <fala #tiny|wave
kręgle 154 ninepins, bowling
pięcioro 252 five (children, or a mixed group) <pięć
lśnić 258 to gleam, sparkle
chylić 531 to bend, to bow (one’s head)
umykać 89 to escape, slip away =umknąć
po-|lep|-sz|-ać 17 to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 80 fourteenth <czternaście
kolebka 1 cradle
uszczęśliwiać 57 to make happy =uszczęśliwić
pod-|grzać 208 to heat up <grzać =podgrzewać #up
spryt 8 cleverness, cunning
lepić 670 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
jęczmień 116 barley; stye
analfabeta 102 illiterate person
kolekcjon|-ować 86 to collect (as a hobby) <kolekcja ~VRB:ować
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
nordycki 11 Nordic
ormiań|-ski 11 Armenian <Ormianin ~ADJ:ski
islandz|-ki 11 Icelandic <Islandia ~ADJ:ski
kufel 178 beer mug
tyć 910 to put on weight =przytyć
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
cieśla 537 carpenter
romański 11 Romance; Romanesque
grill|-ować 105 to barbecue <grill ~VRB:ować
za-|kłopot|-ać 982 to embarrass, to disconcert <kłopot #make|trouble|(verb)
kubeł 659 bucket, bin
użalać 57 (się) to feel sorry (for: nad) <żal
mięcz|-ak 366 weakling, softie; mollusc <miękki ~SFX:trait #soft|one who
spychać 35 to push off, push down =zepchnąć
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
prze-|cen|-a 5 price cut, sale <przecenić #over again
sześcienny 0 cubic
u-|nie-|ruchom|-ić 44 to immobilise <nieruchomy ~VRB:ić #make|not|movable
owijać 7 to wrap <owinąć =owinąć
przymykać 25 to half-close =przymknąć
u-|chwalać 35 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
ślicznotka 1 pretty girl <śliczny
dyskrecja 2 discretion
z-|wieść 386 to deceive, mislead <wieść =zwodzić #aside
grzyw|-ka 1 fringe, bangs <grzywa ~DIM:fn
roz-|śmiesz|-ać 57 to make laugh <rozśmieszyć =rozśmieszyć ~ASP:ipf #||keep …ing
przy-|swo|-ić 157 to absorb, master <swój =przyswajać ~VRB:ić #to
za-|dłuż|-yć 14 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Rom|-ka 1 Roma woman <Rom ~SFX:fem
obrywać 57 to tear off; to get hit (informal) =oberwać
anonim 4 anonymous letter
gęs|-i 55 goose, of a goose <gęś
w-|łaz 4 hatch, manhole <włazić ~NOM:zero
kiwać 85 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 46 to paralyse =sparaliżować
gin 4 gin
u-|pewn|-iać 25 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf #||keep …ing
od-|rywać 7 to tear off, to tear away <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 344 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
wy-|ryć 104 to engrave, carve <ryć #out
łzaw|-ić 681 to water (of eyes) <łza #|(verb)
bilard 359 billiards, pool
o-|próżn|-ić 39 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|zazdrośc|-ić 456 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
drgnąć 82 to twitch, flinch =drgać
wyjawiać 25 to reveal, disclose =wyjawić
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
konopie 176 hemp, cannabis
u-|syp|-iać 7 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
biwak 13 camping, camp
plaster|-ek 20 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 1 cook (a woman) <kucharz ~SFX:fem
Sudety 74 the Sudetes (mountains in the south-west)
zawijać 35 to wrap up; to roll up (one’s sleeves) =zawinąć
konserwatyzm 4 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
uprzeć 282 (się) to dig one’s heels in, insist =upierać
o-|świetl|-ać 7 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf #||keep …ing
prze-|do-|stawać 344 (się) to get through =przedostać #through|as far as|stand
tulić 907 to cuddle =przytulić
cen|-nik 18 price list <cena ~SFX:nik
s-|chłodz|-ić 52 to chill, cool <chłodzić =schładzać #down
wisien|-ka 1 little cherry <wiśnia ~DIM:fn
roz-|rywać 7 to tear apart <rozerwać =rozerwać ~ASP:ipf
za-|kląć 345 to swear; to cast a spell on <kląć =kląć ~ASP:pf
teoret|-yk 16 theorist <teoria #|one who
po-|ręcz 72 handrail, banister <ręka #along|hand
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 46 to wage war <woj ~VRB:ować
wędkarstwo 15 fishing, angling
wiolonczela 79 cello
kangur 140 kangaroo
roz-|śmiesz|-yć 91 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
trzask 13 crack, bang
po-|płakać 776 to cry for a while; (się) to burst into tears <płakać
kromka 1 slice (of bread)
osiem|-na-|-st|-y 80 eighteenth <osiemnaście
zbieżny 0 convergent, coinciding
wy-|żyw|-ić 183 to feed, to provide food for <żywić =żywić ~ASP:pf
zbyć 203 to brush off; to sell off =zbywać
ropucha 135 toad
z-|lecieć 339 to fall down (informal); to fly by (of time, informal); (się) to come flocking <lecieć #down
amulet 8 amulet, charm
żyzny 461 fertile
ćwiart|-ka 1 quarter <ćwierć ~DIM:fn
za-|śmiać 281 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 20 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 25 to glance, to peek =zerknąć
ruletka 1 roulette
poza|ziem|-ski 11 extraterrestrial <ziemski ~NPFX:place #beyond|earth|(adjective)
wy-|zwać 130 to challenge; to call names, to insult <zwać =wyzywać #out
z-|głęb|-ić 39 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
rżnąć 829 to saw, to cut; (vulgar) to screw
zapinać 35 to fasten, do up =zapiąć
aspiryna 5 aspirin
asystować 46 to assist
mocz|-yć 300 to wet, soak <mokry =zmoczyć ~VRB:ić
pony 773 pony
po-|zywać 35 to sue, to take to court <pozwać =pozwać ~ASP:ipf
fiolet 8 purple, violet
wybredny 6 fussy, picky
po-|drapać 146 to scratch <drapać =drapać ~ASP:pf
katolicz|-ka 1 Catholic (a woman) <katolik ~SFX:fem
rom|-ski 11 Roma, of the Roma <Rom ~ADJ:ski
po-|rąbać 331 to chop up <rąbać =rąbać #to pieces
produkt|-ywny 6 productive <produkt ~INTL:alny
przeskakiwać 279 to jump over; to skip =przeskoczyć
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 7 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 99 (się) to have a nap <drzemać =drzemać
pijawka 1 leech <pić
dziąsło 260 gum (in the mouth)
przymknąć 87 to half-close =przymykać
login 4 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 179 block of wood, log
za-|troszcz|-yć 91 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
kawior 26 caviar
migowy 0 sign (as in sign language)
bransoleta 19 bracelet (large), bangle
Włosz|-ka 1 Italian (woman) <Włoch ~SFX:fem
wypaczyć 14 to warp, distort =wypaczać
obywatel|-ka 1 citizen (a woman) <obywatel ~SFX:fem
zdumi|-ony 45 astonished, amazed <zdumieć ~PART:ny
prze-|sad|-ny 0 exaggerated, excessive <przesada ~ADJ:ny #too much|plant|of …
z-|węż|-enie 3 narrowing <zwęzić ~NOM:vn #make
migotać 693 to flicker, twinkle
za-|burz|-ać 17 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf #||keep …ing
sanki 125 sledge, sled
roz-|budow|-ywać 69 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
kaloryfer 50 radiator
za-|awans|-ować 10 to advance, to take further <awansować #done
żaluzja 2 blind (on a window)
za-|ręcz|-ony 45 engaged (to be married) <zaręczyć ~PART:ny #for keeps|hand
przyśpieszać 17 to speed up (also przyspieszać) =przyśpieszyć
pieczeń 122 roast, roast meat <piec
dokład|-ka 1 second helping <dokładać ~NOM:ek
na-|głośn|-ić 39 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
z-|liczyć 14 to count (up) <liczyć #together
u-|waż|-ny 6 attentive, careful <uwaga ~ADJ:ny
na-|głaśn|-iać 7 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf #||keep …ing
z-|łowić 182 to catch (a fish) <łowić =łowić #done
po-|parz|-enie 3 burn, scald <poparzyć ~NOM:vn
z-|obraz|-ować 10 to illustrate, show <obrazować =obrazować #done
od-|cisnąć 180 to leave (a print, a mark); to press out <cisnąć =odciskać #off
za-|ręcz|-yć 14 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
jamnik 62 dachshund
sztućce 225 cutlery
na-|jem|-ca 42 tenant <nająć ~SFX:agent
drogeria 2 chemist’s (for cosmetics and household goods)
nadziewać 35 to stuff, fill =nadziać
pod-|skak|-iwać 279 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wegetar|-iański 11 vegetarian <wegetarianin ~ADJ:ski
zapierać 106 to take (one’s breath) away; to brace =zaprzeć
wy-|pożyczać 35 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
zaniknąć 985 to fade away, disappear =zanikać
wiosło 260 oar, paddle
tratwa 5 raft
rozjaśniać 17 to brighten, lighten =rozjaśnić
trzaskać 17 to bang, to slam; to crack =trzasnąć
próchnica 24 tooth decay
klon|-owy 0 maple <klon ~ADJ:owy
z-|mielić 49 to grind, to mince <mielić =mielić ~ASP:pf
ś-|ciemn|-iać 57 to fib, make things up (informal); to darken; (się) to get dark <ściemnić =ściemnić ~ASP:ipf #||keep …ing
Chin|-ka 1 Chinese (woman) <Chińczyk ~SFX:fem
wyrządzać 7 to do, cause (harm, damage) =wyrządzić
przy-|swaj|-ać 35 to absorb, master <przyswoić =przyswoić ~ASP:ipf #||keep …ing
za-|truwać 7 to poison, to contaminate <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
włoch|-aty 65 hairy, shaggy <włos ~ADJ:aty
przy-|pal|-ić 49 to burn, singe <palić =przypalać #a little
rabować 12 to rob, plunder =obrabować
kij|-ek 20 small stick; ski pole <kij ~DIM:m
grz|-anka 1 piece of toast; crouton <grzać ~NOM:ek
po-|skutk|-ować 92 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 36 bricklayer <mur ~SFX:arz
Azjat|-ka 1 Asian (woman) <Azjata ~SFX:fem
portki 125 trousers (informal)
zasuwać 495 to draw, close (curtains, a bolt); to slave away (informal) =zasunąć
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
balustrada 34 railing, banister
obrus 248 tablecloth
konać 17 to be dying (bookish)
nie-|u-|lecz|-alny 0 incurable <uleczyć ~ADJ:neg #not|done|cure|-able
z-|gnieść 476 to crush <gnieść =gnieść #done
ze-|drzeć 1001 to tear off; to fleece <drzeć =zdzierać #off
po-|rzecz|-ka 1 currant (red or black) <rzeka #along|river|thing
konduktor 29 ticket inspector, train guard
obiad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
czub 64 crest, tuft
po-|smarować 10 to spread, smear <smarować =smarować #all over
piecząt|-ka 1 rubber stamp, stamp <pieczęć ~DIM:fn
pod-|bród|-ek 20 chin <broda ~NPFX:place #under|chin|(noun)
po-|być 443 to be, to stay (for a while) <być #a while
nie-|drogi 220 inexpensive <drogi ~ADJ:neg
syn|-owa 155 daughter-in-law <syn #|(noun)
zanurzać 7 to dip, immerse =zanurzyć
scyzoryk 18 penknife
wąchać 25 to smell, sniff =powąchać
ś-|cisnąć 180 to squeeze <cisnąć =ściskać #together
żelaz|-ko 56 iron (for clothes) <żelazo ~DIM:fn
klękać 25 to kneel down =klęknąć
do-|ręcz|-yć 14 to deliver, hand over <ręka =doręczać #to someone||(verb)
od-|lat|-ywać 197 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
kemping 13 campsite
czterdziest|-ka 1 forty; fortieth birthday <czterdzieści #forty|thing
bryza 5 breeze
na-|kreślić 49 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 448 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
s-|puchnąć 239 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 66 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
po-|zamykać 271 to close (one after another), lock up <zamykać #one by one
nieprzerwany 0 uninterrupted <przerwać
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
wabić 161 to lure; (się) to be called (of a dog) =zwabić
telegram 4 telegram
kul|-isty 80 spherical <kula ~ADJ:aty #ball|like a …
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 212 to make dirty, soil <brudny =pobrudzić ~VRB:ić
po-|tłuc 342 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 144 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
po-|mnożyć 452 to multiply <mnożyć =mnożyć #done
s-|chronić 204 (się) to take shelter, to take refuge <chronić =chronić #done
wy-|tatuować 66 to tattoo <tatuować =tatuować ~ASP:pf
za-|adoptować 10 to adopt (a child) <adoptować =adoptować #done
akordeon 4 accordion
kuleć 661 to limp
zwoływać 69 to call together, convene =zwołać
za-|miatać 25 to sweep <zamieść =zamieść ~ASP:ipf
wykręcać 25 to unscrew, take out; to wring (out); (się) to wriggle out =wykręcić
uniform 4 uniform
osuszać 7 to dry; to drain =osuszyć
równ|-o-|czes|-ny 152 simultaneous <czas ~CMP:compound #equal||time
sroka 22 magpie
wychylać 25 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylić
rozpiąć 819 to undo, unbutton =rozpinać
ganek 23 porch
w-|lecieć 240 to fly in <lecieć =wlatywać #in
Mongolia 2 Mongolia
wanilia 2 vanilla
s-|kle|-ić 234 to glue together <kleić =kleić #together
po-|ręcz|-yć 110 to vouch (for: za) <ręczyć =ręczyć #done
absorbować 12 to absorb =zaabsorbować
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
regał 38 shelving unit, bookcase
u-|przedz|-ony 45 prejudiced; warned <uprzedzić ~PART:ny
wy-|ciekać 76 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 845 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 17 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 975 to flash, start to shine
winylowy 0 vinyl
handl|-owiec 124 salesman; trader <handel ~SFX:agent
Ormianin 151 Armenian (a man)
czar|-ownik 16 wizard, sorcerer <czar ~SFX:nik
niepojęty 65 inconceivable <pojąć
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
podmuch 73 gust
samot|-nik 16 loner <samotny ~SFX:nik
s-|trawić 44 to digest <trawić =trawić ~ASP:pf
znoś|-ny 6 bearable, tolerable <znosić ~ADJ:alny
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
staran|-ny 6 careful, neat <starać ~ADJ:ny
po-|chył|-y 47 sloping, slanting <pochylić #down|bend
prze-|kręcać 35 to turn; to twist (words) <przekręcić =przekręcić ~ASP:ipf
z-|głęb|-iać 25 to explore, get to the bottom of <zgłębić =zgłębić ~ASP:ipf #||keep …ing
ważka 1 dragonfly
przedsiębiorczy 21 enterprising
woń 122 scent, fragrance; (strong) smell (bookish)
od-|separować 10 to separate <separować =separować #apart
rozbrajać 85 to disarm; to defuse =rozbroić
wz-|naw|-iać 35 to resume, to renew <wznowić =wznowić ~ASP:ipf #||keep …ing
ulotny 6 fleeting
mdły 47 bland, insipid; sickly
przykuwać 132 to rivet, catch (attention); to chain (to: do) =przykuć
syty 118 full, not hungry any more
nadziać 268 to stuff, to fill (with a filling) =nadziewać
komoda 107 chest of drawers
przy-|lat|-ywać 197 to arrive by air, fly in <latać =przylecieć ~ASP:ipf #arriving
wiert|-arka 1 drill <wiercić ~SFX:tool
częstować 108 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 45 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 71 to crumble, to crush =pokruszyć
dwudziestka 1 (number) twenty <dwadzieścia
czepek 20 cap (close-fitting, as for swimming), bonnet
noc|-nik 18 chamber pot, potty <noc ~SFX:nik
pagórek 20 hillock <góra
nienaganny 0 faultless, impeccable
skorup|-iak 62 crustacean <skorupa #|thing
śnież|-yca 24 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 104 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 1 tennis player (a woman) <tenisista ~SFX:fem
z-|irytować 66 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 86 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
dolegać 28 to ail, to trouble (co ci dolega?: what’s wrong with you?)
pochylać 17 to bend, tilt; (się) to bend down, lean =pochylić
jąkać 17 (się) to stammer
wygasać 76 to expire; to die out =wygasnąć
po-|smak|-ować 81 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 350 to value, put a price on <cenić =wyceniać #out
dusz|-ek 121 little ghost, sprite <duch ~DIM:m
Gruzin 53 Georgian (a man) <Gruzja
u-|kąsz|-enie 3 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 1 vowel <głos ~CMP:compound #by itself||voice
żyt|-ni 55 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 7 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
woj 946 warrior (long ago)
zręczny 6 skilful, deft
kafejka 1 café
kosmonauta 102 cosmonaut <kosmos
nie-|wiad|-omy 0 unknown <wiadomy ~ADJ:neg
seler 50 celeriac, celery
siedem|-na-|-st|-y 80 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
wełni|-any 0 woollen <wełna #|(adjective)
żeglować 46 to sail
los|-ować 224 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
po-|krzyż|-ować 10 to thwart (plans) <krzyżować =krzyżować #all over
u-|bez-|piecz|-ać 7 to insure <ubezpieczyć =ubezpieczyć ~ASP:ipf #|||keep …ing
bankrut 43 bankrupt
przy-|mierz|-yć 14 to try on <mierzyć =przymierzać #to
owoc|-ować 188 to bear fruit <owoc =zaowocować ~VRB:ować
transfuzja 2 transfusion
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
s-|chod|-ek 20 (single) step, stair <schody ~DIM:m
obojczyk 18 collarbone
konsumować 86 to consume =skonsumować
jadowity 118 venomous
szum|-ieć 885 to hum, to rustle <szum #|(verb)
emigrować 153 to emigrate =wyemigrować
ze-|starz|-eć 139 (się) to grow old <starzeć =starzeć #done
warzyć 922 to brew =uwarzyć
baseballowy 0 baseball
borsuk 62 badger
z-|równoważyć 14 to balance, to offset <równoważyć =równoważyć ~ASP:pf
za-|prac|-owany 0 very busy, overworked <zapracować ~PART:ny #too much|work
wy-|łazić 958 to climb out, crawl out (informal) <łazić =wyleźć #out
osiemset 734 eight hundred
pad|-l|-ina 5 carrion <paść #fall dead|that has …|(noun)
o-|kłamać 331 to lie to somebody <kłamać =okłamywać #(faded)
nucić 715 to hum (a tune) =zanucić
rozpaczać 106 to despair, grieve <rozpacz
wy-|sysać 7 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
w-|kręcać 101 to screw in; (informal) to wind up <wkręcić =wkręcić ~ASP:ipf
za-|kwitnąć 144 to come into bloom <kwitnąć =zakwitać #starting
zombi 314 zombie
wy-|sil|-ać 89 (się) to make an effort <wysilić =wysilić ~ASP:ipf #||keep …ing
po-|spieszyć 91 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 100 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 132 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
błąkać 17 (się) to wander, stray
przeziębić 39 (się) to catch a cold =przeziębiać
saldo 284 balance (of an account)
mobilizować 12 to mobilise, to motivate =zmobilizować
szofer 29 chauffeur; driver (old-fashioned, today kierowca)
za-|dziw|-ić 44 to astonish, amaze <dziwić =zadziwiać #done
ryć 201 to dig, to root; to carve
przy-|wyk|-nąć 144 to get used to #to|used to|(verb)
s-|płukać 477 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
nieprzewidziany 0 unforeseen <przewidzieć
pąk 18 bud (of a flower)
dziewięt|-na-|-st|-y 80 nineteenth <dziewiętnaście
kieszon|-ka 1 small pocket <kieszeń ~DIM:fn
po-|naw|-iać 35 to renew, to repeat <ponowić =ponowić ~ASP:ipf #||keep …ing
oszczędny 6 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 113 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 5 cobweb, spider’s web <pająk #|(noun)
u-|puścić 78 to drop, let fall <puścić =upuszczać #away
hoke|-ista 41 hockey player <hokej ~INTL:ista
czop|-ek 20 suppository; little plug <czop ~DIM:m
mętny 6 cloudy, murky
otrząsnąć 277 (się) to shake off, recover (from: z) =otrząsać
od-|czekać 100 to wait for a while <czekać #the full time
bakłażan 147 aubergine, eggplant
alibi 37 alibi
dotować 105 to subsidise
do-|ganiać 89 to catch up with <dogonić =dogonić ~ASP:ipf
hałaś|-liwy 40 noisy <hałas ~ADJ:liwy
za-|żart|-ować 92 to joke, to be kidding <żartować =żartować ~ASP:pf
wy-|trwa|-ły 128 persistent, steadfast <wytrwać ~PART:ly #to the end|last|that has …
prosi|-acz|-ek 121 (little) piglet <prosiak ~DIM:m
astrologia 2 astrology
trywialny 6 trivial
akr 50 acre
haftować 105 to embroider =wyhaftować
wy-|mierz|-ać 7 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf #||keep …ing
dopłacać 57 to pay extra =dopłacić
wy-|słuch|-iwać 969 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 1 shoelace <sznurować
s-|koszt|-ować 81 to taste, to try (food) <kosztować #done
odraza 5 disgust, revulsion
za-|płonąć 165 to burst into flames; to light up <płonąć #starting
wieńcz|-yć 256 to crown, to top off <wieniec =uwieńczyć #|(verb)
s-|treśc|-ić 78 to summarise <treść =streszczać #down||(verb)
słój 848 large jar; ring (in wood)
wietrz|-yć 481 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 26 grease, lubricant
chroniczny 0 chronic
od-|dzwon|-ić 204 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 878 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 108 (się) to savour, to relish
wy-|pijać 25 to drink up <pić =wypić #to the end
Ukrain|-ka 1 Ukrainian (woman) <Ukrainiec ~SFX:fem
do-|płacić 369 to pay extra <płacić =dopłacać #extra
po-|machać 120 to wave (for a moment) <machać #for a while
sześćset 308 six hundred
chrzc|-iny 83 christening party <chrzcić #|(noun)
wy-|kole|-ić 234 to derail (a train); (się) to go off the rails <kolej =wykolejać #out|track|(verb)
migrować 46 to migrate
kimono 15 kimono
potykać 25 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
hostel 54 hostel
po-|głaskać 767 to stroke, pat <głaskać =głaskać #a little
tapicerka 1 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 1 trifle, little thing <drobny
minut|-ka 1 a minute, a moment <minuta ~DIM:fn
jedyn|-ak 16 only child (a boy) <jedyny #only|one who
szop 67 raccoon
Brytyj|-ka 1 Briton (woman) <Brytyjczyk ~SFX:fem
zbro|-ić 997 to arm <zbroja =uzbroić #arms, gear|(verb)
prze-|trzeć 158 to wipe; to wear through <trzeć =przecierać #through
są-|siedz|-ki 11 neighbourly <sąsiad ~ADJ:ski
usprawniać 17 to improve, to make more efficient <usprawnić =usprawnić
po-|wiewać 106 to flutter; to blow gently <wiać #a little
śmigło 335 propeller
po-|ryw 4 gust; impulse <porywać ~NOM:zero
wdow|-iec 124 widower <wdowa #|man
hipopotam 67 hippopotamus
mrow|-isko 63 anthill <mrówka ~SFX:isko
piec|-yk 18 small stove, heater <piec² ~DIM:m #stove|little
łotew|-ski 11 Latvian <Łotwa ~ADJ:ski
sklejać 35 to glue together, to build (a model) =skleić
zapaśnik 16 wrestler
wz-|lot 8 rise (wzloty i upadki: ups and downs) <wzlecieć ~NOM:zero
podł|-ość 9 meanness, a vile act <podły ~SFX:osc
herba|t|-nik 175 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
u-|święc|-ić 59 to sanctify <święty =uświęcać ~VRB:ić #make
przy-|stosow|-ywać 69 to adapt, to adjust (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
staczać 25 to fight (a battle); (się) to roll down, go downhill =stoczyć
wy-|krzyk|-nik 18 exclamation mark; interjection <wykrzyknąć ~SFX:nik
u-|gas|-ić 97 to put out (a fire); to quench <gasić =gasić #done
mikrofalowy 0 microwave
od-|pad|-ek 20 scrap, piece of waste <odpaść ~NOM:ek
spostrzec 861 to notice, spot =spostrzegać
żurawina 5 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
głup|-stwo 15 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 48 heartburn
sztabka 1 bar (of gold)
usnąć 241 to fall asleep =usypiać
grzywa 5 mane
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
ziścić 1011 (się) to come true (bookish)
żywopłot 8 hedge
po-|drzeć 158 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 3 X-ray <prześwietlić ~NOM:vn
kropl|-ówka 1 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
słoweń|-ski 11 Slovenian <Słowenia ~ADJ:ski
za-|czerwien|-ić 94 to redden; (się) to blush <czerwienić =czerwienić #done
Hiszpan|-ka 1 Spaniard (woman) <Hiszpan ~SFX:fem
zjeżdż|-alnia 31 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 14 to dry; to drain <suszyć =osuszać #all over
nie-|u-|wag|-a 48 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 35 to equip, to fit out (with: w) <wyposażyć =wyposażyć
z-|wodz|-ić 1024 to deceive, lead on <wodzić =zwieść #aside
z-|wabić 44 to lure <wabić =wabić #done
mruczeć 136 to purr; to mutter
za-|syp|-ywać 131 to cover, to bury (in snow, questions) <zasypać =zasypać ~ASP:ipf
jogging 13 jogging
wod|-o-|rost 88 seaweed <woda ~CMP:compound #water||grow
schab 4 pork loin
foto|radar 26 speed camera <radar ~CMP:compound #photo|radar
kram 4 market stall; trouble, bother (informal)
po-|wędrować 92 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurz|-ać 25 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf #||keep …ing
wychylić 49 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylać
westchnąć 82 to sigh =wzdychać
brat|-anica 24 niece (a brother’s daughter) <brat #|daughter of
wyginać 17 to bend (out of shape) =wygiąć
hałas|-ować 46 to make noise, be noisy <hałas ~VRB:ować
równoważyć 71 to balance, to offset =zrównoważyć
prze-|cen|-iać 35 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf #||keep …ing
drap|-acz 60 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
promieni|-ować 46 to radiate <promień ~VRB:ować
oślepiać 17 to blind, dazzle =oślepić
nieugięty 65 unyielding <ugiąć
ramiącz|-ko 56 strap (of a dress) <ramię ~DIM:fn
skos 4 slant; (na skos) diagonally
za-|nie-|czyszcz|-ać 7 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf #|||keep …ing
czereśnia 31 sweet cherry
s-|pleść 476 to interlace, to weave together <pleść =splatać #together
kożuch 171 sheepskin coat; skin (on milk)
przy-|tom|-ny 6 conscious, alert ~ADJ:ny #at|that
pod-|szyć 104 to line (a garment); (się) to pass oneself off as (somebody: pod) <szyć =podszywać #under
pieścić 751 to caress, to fondle =popieścić
prze-|cen|-ić 94 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 132 to authorise =upoważnić
zatykać 17 to block, plug =zatkać
w-|sypać 953 to pour in (flour, sugar) <sypać =wsypywać #in
kozi|-o-|roż|-ec 383 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
niderlandzki 11 Dutch
stóg 205 haystack
dawk|-ować 105 to dose <dawka ~VRB:ować #dose
szczypać 409 to pinch; to sting =uszczypnąć
kredens 4 sideboard, dresser
wędk|-ować 112 to fish (with a rod) <wędka ~VRB:ować
o-|słab|-nąć 333 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
słomi|-any 0 straw <słoma #|(adjective)
od-|wilż 72 thaw <wilgoć #(faded)
wlec 942 to drag
po-|parz|-yć 14 to burn, scald <parzyć =parzyć #done
grzmot 8 clap of thunder <grzmieć
roz-|pak|-ować 10 to unpack, unwrap <pakować =rozpakowywać #un-
za-|mraż|-ać 7 to freeze (something) <zamrozić =zamrozić ~ASP:ipf #||keep …ing
tchórz|-yć 267 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
gośc|-ina 5 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
ob-|rabować 10 to rob <rabować =rabować #all over
od-|ludzi|-e 68 the middle of nowhere #away|people
nakrętka 1 nut (for a bolt); screw cap
wy-|kombinować 92 to figure out, come up with (informal) <kombinować =kombinować #out
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
strumyk 18 brook, little stream <strumień
wegetari|-anka 1 vegetarian (a woman) <wegetarianin ~SFX:fem
ostatek 20 remnant, the last of
po-|spać 780 to sleep for a bit <spać #a while
ożywiać 7 to bring to life, liven up =ożywić
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 25 to lower <zniżyć =zniżyć ~ASP:ipf #down|low
mal|-ar|-ka 1 painter (a woman) <malarz ~SFX:fem
pieg 18 freckle
mdl|-eć 396 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
z-|węż|-ać 7 to make narrower; (się) to get narrower <zwęzić =zwęzić ~ASP:ipf #make|narrow|keep …ing
o-|krąż|-ać 17 to circle, go round <okrążyć =okrążyć ~ASP:ipf #||keep …ing
karmel|-owy 0 caramel <karmel ~ADJ:owy
wiktoriański 11 Victorian
rzodkiew|-ka 1 radish <rzodkiew ~DIM:fn
wy-|stygnąć 144 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
przeginać 28 to go too far (informal); to bend =przegiąć
rumieniec 198 blush
grzmieć 610 to thunder =zagrzmieć
prze-|dzier|-ać 17 to tear; (się) to fight one’s way through <przedrzeć =przedrzeć ~ASP:ipf #through|tear|keep …ing
zwięzły 1023 concise
delegować 86 to delegate =oddelegować
Afryk|-anin 210 African (a man) <Afryka ~SFX:inhab
drzazga 48 splinter
firanka 1 net curtain
kapsel 178 bottle cap
monotonny 6 monotonous
bluszcz 84 ivy
ob-|darz|-ać 35 to bestow (on somebody), endow <obdarzyć =obdarzyć ~ASP:ipf #||keep …ing
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 24 fire extinguisher <gasić #put out|thing for
modernizować 698 to modernise =zmodernizować
żyto 134 rye
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 1006 to scoff, to gobble up <żreć =żreć ~ASP:pf
wsunąć 96 to slide, slip (something) in; (się) to slip in =wsuwać
turban 4 turban
yerba 5 yerba (mate tea)
jędza 24 hag, shrew
realista 41 realist
homar 140 lobster
ze-|skan|-ować 10 to scan <skanować =skanować #done
zapełniać 35 to fill up =zapełnić
przy-|puścić 78 to suppose; to launch (an attack) <puścić =przypuszczać #to
harfa 5 harp
puchnąć 811 to swell =spuchnąć
korona|wirus 67 coronavirus <wirus #crown|virus
igrać 25 to toy (with), to trifle <grać
skreślać 25 to cross out =skreślić
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 28 to put (someone) off <obrzydzić =obrzydzić
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
za-|smak|-ować 92 to taste good to (somebody); to get a taste of <smakować #start
prze-|budzić 52 to wake; (się) to wake up <budzić =przebudzać #done
chleb|-ek 20 (little) loaf, bread <chleb ~DIM:m
przebaczać 17 to forgive <przebaczyć =przebaczyć
ostryga 48 oyster
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 25 to hear confession; (się) to confess =wyspowiadać
niezdarny 0 clumsy
przy-|śn|-ić 243 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 1 liver (as food) <wątroba ~DIM:fn
przeliczać 35 to count (over); to convert (money) =przeliczyć
kowadło 114 anvil
gnać 227 to race, rush; to drive (cattle)
z-|dusić 97 to stifle, suppress <dusić #done
kiwnąć 82 to nod (once), to beckon <kiwać =kiwać
rumien|-ić 823 (się) to blush <rumiany =zarumienić ~VRB:ić
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
włóczyć 123 (się) to roam, wander
prze-|chadz|-ać 17 (się) to stroll <chodzić ~ASP:ipf #through||keep …ing
adaptować 12 to adapt, to convert
twaróg 205 curd cheese, white cheese
śpiew|-acz|-ka 1 singer (a woman) <śpiewak ~SFX:fem
za-|gotow|-ać 10 to bring to the boil <gotować =zagotowywać #starting
nieoceniony 45 invaluable <ocenić
śliwa 5 plum tree
pięć|-dziesiąt|-ka 1 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
estoń|-ski 11 Estonian <Estonia ~ADJ:ski
roze-|śmiać 268 (się) to burst out laughing <śmiać #starting
za-|chmurz|-enie 3 cloud, cloudiness (in a forecast) <zachmurzyć ~NOM:vn
wy-|drążyć 14 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 91 (się) to do (someone) a service <służyć #to
z-|dech|-ły 47 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
sprzątnąć 87 to tidy up, clear away; to snatch away (informal)
koszerny 0 kosher
za-|smuc|-ić 280 to sadden; (się) to become sad <smucić =smucić #done
od-|wzajemn|-ić 39 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
prze-|zyw|-ać 101 to call names <przezwać =przezwać ~ASP:ipf #over again|call|keep …ing
slalom 4 slalom
u-|czesać 486 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
wy-|kładz|-ina 5 fitted carpet, floor covering <wykładać #all over|lay|thing
sonet 8 sonnet
pysk|-ować 112 to talk back, to be cheeky (informal) <pysk ~VRB:ować
o-|panow|-ywać 174 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 29 tenor (singer)
sezam 4 sesame
przygnębiony 45 depressed, downcast
segregować 105 to sort (rubbish, papers) =posegregować
stygnąć 318 to cool down, go cold =wystygnąć
dłuto 134 chisel
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 224 to distribute
błonnik 18 (dietary) fibre
spół|głos|-ka 1 consonant <głos ~NPFX:degree #together|voice|thing
s-|kurczyć 14 to shrink something; (się) to shrink <kurczyć =kurczyć #done
surfing 13 surfing
na-|pinać 7 to tighten, tense <napiąć =napiąć ~ASP:ipf #|stretch
rozszczepić 44 to split =rozszczepiać
rozbieżny 0 divergent
sień 122 hallway (in an old house)
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 5 margarine
po-|śpieszyć 91 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 460 to exceed, surpass =przewyższać
wagary 74 truancy (iść na wagary: to play truant)
my|-dl|-ić 702 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 267 to vouch (for: za) <ręka =poręczyć #|(verb)
zgraja 322 gang, pack
zwierzać 25 (się) to confide (in: DAT) <zwierzyć =zwierzyć
czop 552 plug, bung
kłębek 20 ball (of wool)
prac|-owit|-ość 9 diligence <pracowity ~SFX:osc
rozważny 6 thoughtful, prudent <rozwaga
plot|-k|-ować 289 to gossip <plotka ~VRB:ować
kląć 639 to swear, to curse =zakląć
za-|sięgnąć 82 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
o-|krąż|-yć 14 to circle, go round <krążyć =okrążać #around
podwinąć 96 to roll up, tuck up =podwijać
daremny 0 futile, vain
dżdżownica 24 earthworm
wy-|cel|-ować 10 to take aim <celować =celować #out
zamilknąć 144 to fall silent
przeźroczysty 109 transparent, see-through (another spelling of przezroczysty)
warzywn|-iak 18 greengrocer’s; vegetable garden (informal) <warzywo #|thing
aligator 140 alligator
rościć 817 to claim, to lay claim (to: do)
u-|nie-|zależn|-ić 39 to make independent <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 56 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 968 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 37 Esperanto
opróżniać 35 to empty =opróżnić
nieobliczalny 0 unpredictable, capable of anything <obliczyć
wyburzać 101 to demolish, pull down =wyburzyć
przy-|trafiać 28 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 46 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
palnąć 99 to blurt out; to bang, to hit (informal)
u-|mebl|-ować 10 to furnish <meblować =meblować #done
prze-|sądz|-ać 132 to settle, to decide (the outcome); to prejudge <przesądzić =przesądzić ~ASP:ipf #||keep …ing
sprzeczka 1 quarrel, tiff
wściekać 57 (się) to get furious <wściec =wściec
prze-|chow|-alnia 31 left-luggage office <przechować ~SFX:place #through|keep
trolejbus 4 trolleybus
przy-|mroz|-ek 23 ground frost <mróz #a little|frost|thing
chustka 1 headscarf, kerchief
ob-|win|-ić 94 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
rozmaryn 4 rosemary
portier 29 porter, doorman
na-|ślad|-owa|-nie 326 imitation <naśladować ~NOM:vn
kieszon|-k|-owy 0 pocket (as in pocket dictionary) <kieszonka ~ADJ:owy
drwina 5 mockery
złodziej|-ka 1 thief (a woman) <złodziej ~SFX:fem
nie-|czu|-ły 47 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydz|-ać 17 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf #||keep …ing
sprośny 6 bawdy, smutty
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 21 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 61 setting off (on a march) <marsz #out
wiąz 4 elm
za-|dłuż|-ać 25 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf #||keep …ing
zakopywać 131 to bury =zakopać
sunąć 442 to glide, to slide
konserwować 12 to preserve, to maintain =zakonserwować
po-|pływ|-ać 120 to swim for a while <pływać #a while
u-|kłuć 156 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
dociekać 57 to try to find out, to inquire into (bookish) =dociec
nie-|rób 710 lazybones, layabout (informal) <robić #not|work
pod-|wieczor|-ek 338 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 6 meticulous
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 144 to blossom, flourish <kwitnąć =rozkwitać #starting
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
pesymista 41 pessimist
oplatać 132 to wind round =opleść
reszka 1 tails (orzeł czy reszka: heads or tails)
marz|-nąć 425 to be freezing cold, to freeze =zmarznąć #frost|(verb)
czołgać 17 (się) to crawl
w-|kraść 445 (się) to creep in <kraść =wkradać #in
rog|-al|-ik 175 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 1015 to get cold, to freeze <marznąć =marznąć #done
nadęty 65 puffed-up, pompous
prze-|wietrz|-yć 110 to air (a room) <wietrzyć =wietrzyć #through
soczewica 24 lentils
nierozłączny 0 inseparable
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 17 (się) to collide, to crash (with: z) <zderzyć =zderzyć
klas|-ówka 1 class test (at school) <klasa ~SFX:owka #class
prze-|noc|-ować 81 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 1 sister-in-law <szwagier ~SFX:fem
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
pochopny 6 hasty, rash
od-|wzajemn|-iać 89 to return, reciprocate <odwzajemnić =odwzajemnić ~ASP:ipf #||keep …ing
tunika 22 tunic
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
plątać 753 to tangle; (się) to get tangled =zaplątać
lokalizować 12 to locate, to pinpoint =zlokalizować
wydarzać 28 (się) to happen, to occur <wydarzyć =wydarzyć
poważać 101 to respect, to hold in esteem (bookish)
pod-|wieźć 763 to give a lift <wieźć =podwozić #up to
ślizgać 17 (się) to slide, slither; to skate
piać 746 to crow =zapiać
łaskotać 676 to tickle =połaskotać
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
u-|święc|-ać 76 to sanctify (cel uświęca środki: the end justifies the means) <uświęcić =uświęcić ~ASP:ipf #||keep …ing
hiacynt 615 hyacinth
po-|wąchać 100 to smell, take a sniff <wąchać =wąchać #a little
uciszać 25 to silence, quieten =uciszyć
za-|plątać 444 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
u-|ś-|cisnąć 277 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
odchylać 7 to tilt back; (się) to deviate <odchylić =odchylić
na-|dep|-nąć 82 to tread (on: na) <deptać ~VRB:once #onto|tread|once
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzaskać 32 to smash to pieces <trzaskać #apart
roz-|ład|-unek 23 unloading <rozładować #un-|load|(noun)
wilcz|-yca 24 she-wolf <wilk ~SFX:fem
kaleka 22 cripple (offensive), disabled person
koliber 412 hummingbird
za-|gęszcz|-ać 236 to thicken <zagęścić =zagęścić ~ASP:ipf #||keep …ing
ziarn|-ko 56 grain, small seed <ziarno ~DIM:fn
z-|bliż|-eni|-owy 0 contactless (of a card) <zbliżenie ~ADJ:owy #make|close|…-ing
zez 147 squint (of the eyes)
za-|goić 157 (się) to heal <goić =goić #over
zdzierać 25 to tear off; to fleece =zedrzeć
prosi|-ak 62 piglet <prosię #|thing
wy-|brnąć 82 to get out (of a mess: z) <brnąć #out
satysfakcjon|-ować 159 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
do-|chować 32 to keep (a secret, one’s word); (się) to survive <chować #to the end|keep
za-|szok|-ować 66 to shock <szokować =szokować ~ASP:pf
po-|płacać 28 to pay, be worth it (bookish) <płacić #(faded)
penicylina 5 penicillin
po-|rysować 66 to scratch (a surface); to draw for a while <rysować #all over
s-|towarzysz|-yć 14 (się) to form an association <towarzysz #together||(verb)
zadrzeć 468 to pull up; to fall foul (of: z) =zadzierać
pod-|po-|rządkow|-ywać 174 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 528 to baptise <chrzest =ochrzcić
nie-|dokładny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 2 Gaul
z-|budzić 52 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 308 nine hundred
plot|-k|-ar|-a 27 gossip (a woman; informal) <plotka #weave|thing|one who
ostrz|-yć 736 to sharpen <ostry =naostrzyć ~VRB:ić
szczenię 127 pup, puppy
po-|wiać 281 to blow (of the wind) <wiać =wiać ~ASP:pf
za-|spać 990 to oversleep <spać #too long
w-|kręt 149 screw (for wood) <wkręcić #in|turn
odprężać 76 (się) to relax, unwind =odprężyć
szczędzić 877 to spare, stint
flaming 62 flamingo
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 971 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
pod-|liz|-ywać 196 (się) to suck up (to: DAT) <podlizać =podlizać ~ASP:ipf
o-|suw|-isko 63 landslide <osuwać ~SFX:isko #down|slide
s-|kos|-ić 97 to mow <kosić =kosić #done
marszczyć 71 to wrinkle, crease =zmarszczyć
u-|doskonal|-ać 35 to perfect, to improve <udoskonalić =udoskonalić ~ASP:ipf #||keep …ing
za-|świecić 286 to switch on (a light); to light up <świecić =zaświecać #starting
s-|tycz|-ny 0 tangent, touching at one point <stykać ~ADJ:ny #together|touch|of …
z-|gol|-ić 1009 to shave off <golić #off
pieni|-ek 749 stump <pień ~DIM:m
zamieć 334 snowstorm
z-|bywać 236 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
popielniczka 1 ashtray <popiół
uf|-ny 6 trusting <ufać ~ADJ:ny
za-|akcent|-ować 10 to stress, emphasise <akcentować =akcentować #done
prze-|czuwać 89 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
uginać 17 to bend; (się) to sag, give way =ugiąć
do-|finans|-ować 10 to subsidise <finansować #extra
klimatyzator 50 air conditioner <klimat
za-|serwować 66 to serve (food, a ball) <serwować =serwować #done
rozum|-ować 108 to reason <rozum ~VRB:ować
punktualny 6 punctual
wy-|wiesz|-ać 35 to hang out, put up (a notice) <wywiesić =wywiesić ~ASP:ipf #out|hang|keep …ing
z-|nie-|czul|-ać 76 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf #|||keep …ing
wy-|spowiadać 100 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
po-|skarż|-yć 91 (się) to complain <skarżyć =skarżyć #done
puzon 4 trombone
chichotać 526 to giggle =zachichotać
prze-|chadz|-ka 1 stroll <przechadzać ~NOM:ek #through|go|thing
prze-|studiować 81 to study closely <studiować =studiować #through
s-|panik|-ować 66 to panic <panikować =panikować #done
galareta 19 aspic, jelly
po-|gardzać 35 to scorn <pogardzić =pogardzić ~ASP:ipf
trud|-n|-ić 903 (się) to do for a living <trudny ~VRB:ić
targ|-ować 108 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 243 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 992 to shake <trząść =trząść ~ASP:pf
punktualn|-ość 9 punctuality <punktualny ~SFX:osc
od-|wrot|-n|-ość 9 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 76 to chirp
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
niedopatrzenie 3 oversight
roz-|ładow|-ywać 467 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 35 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
gryz 67 bite (of food; informal) <gryźć
poślizgnąć 82 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 1 (little) apple tree <jabłoń ~DIM:fn
w-|pędz|-ić 269 to drive somebody (into debt, despair: w) <pędzić =wpędzać #into|drive|(verb)
fantazjować 108 to fantasise
nie-|trzeźwy 0 drunk, not sober <trzeźwy ~ADJ:neg
wieko 63 lid (of a box or coffin)
tenis|-ówka 1 plimsoll, gym shoe <tenis
wścibski 11 nosy
kalecz|-yć 401 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 35 to notice, spot <spostrzec =spostrzec
tytuł|-ować 86 to title, to give a title to <tytuł =zatytułować ~VRB:ować
nie-|szczery 166 insincere <szczery ~ADJ:neg
wy-|kop|-ywać 131 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
aksamit 8 velvet
wsuwać 35 to slide, slip (something) in; (się) to slip in =wsunąć
przy-|chylić 341 to tilt towards; (się) to agree, to grant (a request) <chylić #towards
błahostka 1 trifle, trivial matter
zarozumiały 128 conceited
cielę 127 calf
warcaby 74 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 782 to fast <post
za-|strzegać 89 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
winieta 19 motorway toll sticker
wy-|przedawać 965 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 106 to burst out, to billow (of flames, smoke) =buchnąć
wy-|regul|-ować 10 to adjust <regulować =regulować #to the end
grejpfrut 604 grapefruit
dźgnąć 87 to stab, jab =dźgać
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
rąbać 367 to chop (wood) =porąbać
u-|bó|-stwi|-ać 28 to adore, to worship <bóstwo #|||(verb)
po-|gardzić 206 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
wy-|cen|-iać 227 to value, put a price on <wycenić =wycenić ~ASP:ipf #||keep …ing
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 6 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
magister|-ka 1 master’s degree; master’s thesis (informal) <magister #|thing
przemknąć 99 to flash by, slip past
o-|pustosz|-eć 139 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 182 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
kłam|-czuch|-a 135 liar, fibber (a woman) <kłamczuch #lie|one who|female
wy-|zysk|-iwać 111 to exploit <wyzyskać =wyzyskać ~ASP:ipf
na-|trafiać 89 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
sadzawka 1 small pond
nie-|mądry 166 unwise, silly <mądry ~ADJ:neg
rezydować 46 to reside
od-|cin|-k|-owy 0 in sections, by section <odcinek ~ADJ:owy
liceal|-ist|-ka 1 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
nakleić 234 to stick on =naklejać
przy-|ciskać 35 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 118 fierce, dogged
po-|lizać 451 to lick <lizać =lizać #a little
niewiniątko 56 (little) innocent <niewinny
kareta 19 carriage, coach
włos|-ie 68 bristles, horsehair <włos #a hair|(collective)
do-|sięgać 28 to reach <sięgać =dosięgnąć #as far as
Holender|-ka 1 Dutchwoman <Holender ~SFX:fem
roz-|mnożyć 452 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 132 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
rabarbar 26 rhubarb
komplet|-ować 86 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
odkręcać 35 to unscrew; to turn on (a tap) =odkręcić
stewardesa 5 air stewardess
odchylić 49 to tilt back; (się) to deviate =odchylać
o-|su|-nąć 145 (się) to slide down, to slump =osuwać #down|slide|(verb)
grusza 24 pear tree
transpłciowy 0 transgender <płeć
język|-o-|znaw|-stwo 15 linguistics <język ~CMP:compound #language||know
w-|tyk|-ać 17 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
uzgadniać 35 to agree on, settle =uzgodnić
kaszl|-eć 633 to cough <kaszel #|(verb)
nie-|dba|-ły 47 careless, sloppy <dbać #||…-ed
z-|szyć 104 to sew up, to stitch; to staple <szyć =zszywać #together
klepka 1 stave, floorboard
schludny 6 neat, tidy
zdrow|-ieć 347 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
prze-|budow|-ywać 131 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
Łotysz 679 Latvian (a man) <Łotwa
Angiel|-ka 1 Englishwoman <Anglik ~SFX:fem
defibrylator 50 defibrillator
pojemny 6 capacious, roomy
sprzeczać 28 (się) to bicker
podkradać 25 to pilfer; (się) to sneak up =podkraść
humanistyka 22 the humanities
ujm|-ujący 21 charming, winning <ujmować ~PART:acy
przygnębić 39 to depress =przygnębiać
więdnąć 937 to wither, wilt =zwiędnąć
wy-|szeptać 340 to whisper <szeptać =szeptać #out
ziewać 25 to yawn =ziewnąć
przecierać 25 to wipe; to wear through =przetrzeć
s-|kalecz|-enie 3 cut, small wound <skaleczyć ~NOM:vn
ciskać 25 to hurl
u-|wieńcz|-yć 14 to crown, to top off <wieńczyć =wieńczyć ~ASP:pf
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
pochyl|-nia 31 ramp (for wheelchairs) <pochylić ~SFX:place
młyn|-arz 36 miller <młyn ~SFX:arz
od-|kurz|-yć 14 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #too much|run
warczeć 136 to growl =warknąć
tuczyć 906 to be fattening; to fatten =utuczyć
za-|przyjaźn|-iać 25 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf #||keep …ing
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 835 to get dry, to dry =wyschnąć
bagietka 1 baguette
trącić 286 to nudge, to touch lightly =trącać
zatapiać 35 to sink (a ship); to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 1 trinket <błyskać ~NOM:ek
prze-|liter|-ować 92 to spell (out) <literować =literować #through
chwiać 530 to shake, sway; (się) to wobble
lw|-ica 24 lioness <lew ~SFX:fem
rozluźniać 17 to loosen; (się) to relax =rozluźnić
spójnik 18 conjunction
przed-|się|wziąć 798 to undertake <wziąć #before|self|take
przy-|darz|-ać 28 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf #||keep …ing
u-|rad|-ować 66 to gladden, delight <radować =radować #done|glad|make
prze-|chwal|-ać 25 (się) to boast, show off <chwalić ~ASP:ipf #too much||keep …ing
o-|puchnąć 239 to swell up <puchnąć =puchnąć #all around
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 277 to shake (once), to give a shake <trząść =potrząsać
osobn|-ość 9 (na osobności) in private <osobny ~SFX:osc
obgadywać 196 to talk (about somebody) behind their back (informal) =obgadać
Czesz|-ka 1 Czech (woman) <Czech ~SFX:fem
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 25 to overcome =przezwyciężyć
łakomy 40 greedy (for food)
z-|węz|-ić 119 to make narrower, to take in (clothes); (się) to get narrower <wąski =zwężać ~VRB:ić #make|narrow
ś-|cier|-ka 1 cloth, dishcloth <ścierać ~NOM:ek
roz-|gryźć 466 to bite open; to figure out (informal) <gryźć #apart
rąbek 20 hem, edge
przypalać 35 to burn, singe =przypalić
hucz|-ny 6 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 1 pianist (a woman) <pianista ~SFX:fem
s-|treszcz|-ać 25 to summarise <streścić =streścić ~ASP:ipf #||keep …ing
po-|jedn|-ać 32 to reconcile; (się) to make peace <jednać =jednać #make
rozpinać 7 to undo, unbutton =rozpiąć
s-|plat|-ać 7 to interlace, to weave together <spleść =spleść ~ASP:ipf #together|weave|keep …ing
kreślić 313 to draw, to sketch =nakreślić
u-|praszać 28 to ask, to request (on notices) <prosić #(faded)
wypaczać 25 to warp, distort =wypaczyć
abstynent 43 teetotaller
kefir 26 kefir (a fermented milk drink)
po-|irytować 10 to irritate <irytować =irytować #done
wy-|korzen|-ić 94 to eradicate <korzeń #out|root|(verb)
roz-|bawi|-ony 45 amused <rozbawić ~PART:ny
po-|ganiać 57 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
statystyk 16 statistician <statystyka
ś-|cisz|-yć 14 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 10 to loosen
po-|zmywać 271 to do the washing-up <zmywać =zmywać ~ASP:pf
nie-|wy-|kształc|-ony 45 uneducated <wykształcony ~ADJ:neg
ochładzać 25 to cool; (się) to get colder =ochłodzić
lutnia 31 lute
do-|praw|-ić 301 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
trój|-a 322 a three at school, a C (informal) <trzy #three|(noun)
żonglować 108 to juggle
o-|patr|-ywać 131 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 87 to dislocate (a joint)
wrzeciono 15 spindle
kum 58 godfather of one’s child; crony
skinąć 145 to nod, beckon
przyimek 20 preposition
bełkot|-ać 507 to gabble, slur <bełkot #|(verb)
jedyn|-acz|-ka 1 only child (a girl) <jedynak ~SFX:fem
Island|-czyk 16 Icelander <Islandia ~SFX:inhab
mejl 141 e-mail
s-|topnieć 219 to melt away <topnieć =topnieć #done
u-|nie-|waż|-n|-iać 25 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
wy-|leźć 489 to climb out, crawl out (informal) <leźć =wyłazić #out
od-|holować 10 to tow away <holować =odholowywać #away
nie-|łaska 22 disfavour, disgrace <łaska ~ADJ:neg
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
ob-|jaśn|-ić 39 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
ślep|-iec 124 blind man (bookish; the neutral word is niewidomy) <ślepy #blind|one who
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
po-|spiesz|-ny 0 fast (of a train); hurried <pospieszyć ~ADJ:ny
kołatać 648 to knock (bookish); to rattle
z-|szy|-wać 35 to sew up, to stitch; to staple <zszyć =zszyć ~ASP:ipf #together|sew|keep …ing
nie-|po-|słusz|-ny 0 disobedient <posłuszny ~ADJ:neg #not|(faded)|listen|(adjective)
fig|-owy 0 fig <figa ~ADJ:owy
Szwed|-ka 1 Swede (woman) <Szwed ~SFX:fem
ciemn|-o-|niebieski 11 dark blue <niebieski ~CMP:compound #dark||blue
o-|cal|-ać 25 to save, rescue <ocalić =ocalić ~ASP:ipf #||keep …ing
u-|siedzieć 920 to sit still <siedzieć #managing it|sit
u-|gośc|-ić 78 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 972 to derive; (się) to come (from: z) <wieść =wywodzić #out
szarlatan 53 charlatan, quack
pustoszyć 71 to lay waste <pusty =spustoszyć
pod-|słuchać 32 to overhear, eavesdrop on <słuchać =podsłuchiwać #secretly
za-|kwitać 76 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 724 to reply (literary) <rzec #back
nie-|wybacz|-alny 0 unforgivable <wybaczać ~ADJ:alny
star|-o-|mod|-ny 6 old-fashioned <moda ~CMP:compound #old||fashion
roz-|mow|-ny 6 talkative <rozmowa ~ADJ:ny
za-|kręcać 25 to turn off (a tap), to screw shut; to turn, to bend <zakręcić =zakręcić ~ASP:ipf
fotogeniczny 0 photogenic
wy-|płukać 477 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg #not|notice|-able
podejrz|-liwy 40 suspicious, mistrustful <podejrzewać ~ADJ:liwy #suspect
pożywny 6 nutritious
konfrontować 86 to confront, to compare =skonfrontować
zadość|uczyn|-ić 204 to make amends; to satisfy, to meet (a request, a demand) (bookish) <uczynić #enough|do
rozwiewać 89 to dispel (doubts); to blow away, scatter =rozwiać
siemię 278 seed (flax, hemp)
prze-|kląć 345 to curse <kląć =przeklinać #(faded)
roz-|głasz|-ać 35 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf #||keep …ing
staran|-n|-ość 9 care, diligence <staranny ~SFX:osc
za-|pędz|-ić 242 to drive (somewhere), chase <pędzić =zapędzać #to a place|drive|(verb)
wymazywać 131 to erase, rub out =wymazać
kursor 50 cursor
wy-|pracow|-ywać 131 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 110 to lower <niski =zniżać ~VRB:ić #down|low
makulatura 27 waste paper
koł|-acz 60 round cake for feast days <koło ~SFX:tool
rekonstruować 86 to reconstruct =zrekonstruować
bieg|-acz|-ka 1 runner (woman) <biegacz ~SFX:fem
kłak 18 tuft (of hair, of fur)
kapować 112 to get it, understand; to inform (on) (slang)
wnuczę 127 grandchild <wnuk
bankrut|-ować 159 to go bankrupt <bankrut =zbankrutować ~VRB:ować
wy-|tresować 66 to train (an animal) <tresować =tresować #done
pod-|jadać 57 to nibble, snack <jeść #secretly
przy-|mus|-ić 97 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
golf|-ista 41 golfer <golf ~INTL:ista
potrącać 227 to jostle; to deduct =potrącić
przepełniać 28 to overfill =przepełnić
naklejać 101 to stick on <nakleić =nakleić
z-|mroz|-ić 1017 to chill, freeze (something) <mrozić =mrozić #done
wściec 955 (się) to get furious =wściekać
za-|wozić 993 to take, drive (to a place) <wozić =zawieźć #to a place
mak|-owiec 142 poppy-seed cake <mak #|thing
za-|świadcz|-yć 110 to testify, certify <świadczyć =zaświadczać #done
z-|grzesz|-yć 91 to sin <grzeszyć =grzeszyć #done
o-|ciepl|-ić 237 to warm; to insulate <ciepły =ocieplać ~VRB:ić #make
prze-|wod|-nicz|-ka 1 guide (a woman) <przewodnik ~SFX:fem
marn|-ość 9 vanity, worthlessness <marny ~SFX:osc
na-|krzyczeć 303 to shout (at: na) <krzyczeć #onto
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
u-|tkać 32 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 14 to wrinkle, crease <marszczyć =marszczyć #done
przy-|szyć 104 to sew on <szyć =przyszywać #onto
upuszczać 25 to drop, let fall =upuścić
pasierbica 24 stepdaughter
podziewać 28 (się) to get to, to be (where?) <podziać =podziać
utykać 25 to limp
moc|-arz 36 strongman <moc ~SFX:arz
rdz|-ewieć 347 to rust <rdza =zardzewieć #rust
zaręczać 28 to vouch; (się) to get engaged =zaręczyć
po-|ślub|-iać 89 to marry, to wed <poślubić =poślubić ~ASP:ipf #||keep …ing
bruksel|-ka 1 Brussels sprouts <Bruksela ~SFX:owka #Brussels|thing
szkic|-ownik 18 sketchbook <szkic ~SFX:nik
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
przeciw-|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~NPFX:degree #|rain|(adjective)
pod-|wozić 764 to give a lift <wozić =podwieźć #up to
błyskać 106 to flash =błysnąć
ścielić 887 to make (a bed) =pościelić
roz-|mieszczać 35 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
prze-|świetl|-ić 237 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
o-|pak|-ować 10 to wrap up <pakować #all around
kobyła 115 mare
chiń|-szcz|-yzna 113 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 6 eloquent
za-|drżeć 492 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|mrużyć 14 to screw up (one’s eyes) <mrużyć =mrużyć #done
za-|kręt|-ka 1 screw cap <zakręcić ~NOM:ek
z-|równ|-ywać 174 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 57 to be fussy (informal) <brzydzić
prze-|mocz|-yć 14 to soak through <moczyć #through
zbawiać 57 to save, to redeem <zbawić =zbawić
wiater|-ek 23 light breeze <wiatr ~DIM:m
przełykać 25 to swallow =przełknąć
do-|noś|-ny 6 loud, resounding <donosić ~ADJ:ny #as far as|carry
trudz|-ić 904 to trouble (bookish); (się) to take the trouble (bookish) <trud #|(verb)
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
roz-|pamięt|-ywać 174 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
hydrant 8 fire hydrant
gaz|-ować 105 to carbonate (a drink); to gas <gaz ~VRB:ować
mleć 696 to grind, to mince (in everyday speech often mielić) =zemleć
za-|dręczać 57 to torment, plague <dręczyć #to death
skocz|-ny 6 lively (music) <skok ~ADJ:ny
ob-|gadać 100 to talk over; to talk (about somebody) behind their back (both informal) <gadać =obgadywać #all around
wy-|egzekwować 81 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 167 to fly in <latać =wlecieć ~ASP:ipf #in
za-|walać 57 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 59 to drill (a hole) <wiercić =wiercić #out
o-|budować 10 to enclose, to build a casing around <budować #around
tokij|-ski 11 Tokyo, of Tokyo <Tokio ~ADJ:ski
po-|brudz|-ić 242 to make dirty, soil <brudzić =brudzić #done
za-|absorbować 10 to absorb <absorbować =absorbować #done
przy-|piln|-ować 81 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
jedn|-ać 28 to reconcile; to win over <jeden =pojednać #|(verb)
po-|segregować 66 to sort (rubbish, papers) <segregować =segregować ~ASP:pf
Korean|-ka 1 Korean (woman) <Koreańczyk ~SFX:fem
snob 365 snob
pływ|-acz|-ka 1 swimmer (a woman) <pływak ~SFX:fem
semafor 50 railway signal
wkradać 28 (się) to creep in =wkraść
s-|policzk|-ować 10 to slap in the face <policzkować =policzkować #done|cheek
s-|kalecz|-yć 14 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
z-|gryźć 466 to bite through, to crack (a nut) <gryźć
mknąć 428 to speed along
s-|po-|żyć 104 to consume, to eat (formal) <żyć =spożywać #done|(faded)
suseł 871 ground squirrel (spać jak suseł: to sleep like a log)
giąć 590 to bend =zgiąć
Kanadyj|-ka 1 Canadian (woman) <Kanadyjczyk ~SFX:fem
wpędzać 25 to drive somebody (into debt, despair: w) =wpędzić
przy-|kręcić 59 to screw on <kręcić =przykręcać #onto
komis 4 second-hand shop
wz-|broni|-ony 45 forbidden (on signs) <wzbronić ~PART:ny
za-|nurk|-ować 92 to dive <nurkować =nurkować #starting
Węgier|-ka 1 Hungarian (woman) <Węgier ~SFX:fem
wy-|dych|-ać 227 to breathe out, to exhale #out|breathe|(verb)
wskrzeszać 25 to bring back to life =wskrzesić
s-|plunąć 145 to spit <plunąć #(faded)
skunks 67 skunk
prząść 795 to spin (thread)
roztropny 6 prudent, sensible
Norweż|-ka 1 Norwegian (woman) <Norweg ~SFX:fem
koledż 61 college
za-|rumien|-ić 350 (się) to blush; to brown (of food) <rumienić =rumienić #done
przygnębiać 106 to depress =przygnębić
rozpakowywać 196 to unpack, unwrap =rozpakować
powieści|-o-|pisarz 36 novelist <powieść ~CMP:compound #novel||writer
rozpostrzeć 468 to spread out (bookish)
przy-|musz|-ać 101 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf #||keep …ing
komercja 2 commercialism
po-|instruować 66 to instruct <instruować =instruować ~ASP:pf
spłukiwać 858 to rinse off, flush =spłukać
portmonetka 1 purse (for coins)
po-|macać 120 to feel, to touch (with the hands) <macać #done
sześć|-dziesiąt|-ka 1 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
cich|-nąć 532 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
jagnię 127 lamb (the animal)
od-|dzwan|-iać 28 to call back <dzwonić =oddzwonić #back|ring
kieszon|-k|-owiec 124 pickpocket <kieszonka ~SFX:agent
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
duszny 6 stuffy, close
u-|knuć 104 to hatch (a plot) <knuć =knuć #done
po-|spacer|-ować 92 to go for a stroll <spacerować #a while
gnieść 598 to crumple; to knead =pognieść
kursywa 5 italics
obój 98 oboe
nastroić 157 to tune; to put in a mood =nastrajać
po-|plam|-ić 301 to stain <plamić =plamić #all over
na-|sunąć 165 (się) to come to mind; to slide on, to pull (a cap) down <sunąć =nasuwać #onto
za-|prze-|stawać 988 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 9 sorrow, grief
łasy 0 greedy, partial (to: na)
powidła 786 plum butter, thick plum jam
kąsać 57 to bite =ukąsić
na-|pędzić 206 to drive; to give (someone a fright) <pędzić =napędzać #|drive
licz|-eb|-nik 18 numeral <liczba ~SFX:nik
roz-|zł|-ośc|-ić 469 to make angry; (się) to get angry <złościć =złościć #starting
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|ostrożny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 104 to pierce <kłuć #through
mżawka 1 drizzle
od-|wozić 726 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
dociec 254 to find out, to get to the bottom of (bookish) =dociekać
u-|żądlić 237 to sting <żądlić =żądlić #done
prze-|świetl|-ać 101 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf #||keep …ing
za-|błądz|-ić 206 to lose one’s way <błądzić =błądzić #(faded)
tornister 189 satchel
powodzić 787 (się) to do well, to get on (in life)
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 139 to go rusty <rdzewieć =rdzewieć #over
opleść 274 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
dźgać 25 to stab, jab =dźgnąć
cykoria 2 chicory
wy-|najd|-ować 400 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
za-|chmurz|-ony 45 overcast, cloudy <zachmurzyć ~PART:ny
przy-|słuch|-iwać 463 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
Laponia 2 Lapland
wyjrzeć 492 to look out
akt|-ówka 1 briefcase <akta ~SFX:owka #files|thing
z-|więd|-ły 47 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
wy-|doić 433 to milk <doić =doić #done
tresować 105 to train (an animal) =wytresować
za-|areszt|-ować 66 to arrest <aresztować =aresztować #done
u-|kąsić 97 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
wyładowywać 131 to unload =wyładować
u-|prać 919 to wash (clothes) <prać =prać #done
u-|zbrajać 35 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
umarzać 487 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 66 to prepare, to get ready <szykować =szykować ~ASP:pf
jęknąć 99 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 25 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 66 to amend (a law) <nowelizować =nowelizować ~ASP:pf
lunąć 165 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
schylić 341 to bow (one’s head); (się) to bend down =schylać
garnąć 587 (się) to cling (to), to be drawn (to)
z-|mocz|-yć 14 to wet, soak <moczyć =moczyć #done
Grecz|-ynka 1 Greek (woman) <Grek ~SFX:fem
grodzić 605 to fence =ogrodzić
za-|świadcz|-ać 106 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf #||keep …ing
za-|marz|-ły 47 frozen <zamarznąć ~PART:ly #over|freeze|that has …
Belgij|-ka 1 Belgian (woman) <Belgia ~SFX:fem
nie-|sta|-ły 47 changeable, inconstant <stały ~ADJ:neg
przestrzec 455 to warn (against: przed) =przestrzegać
feminista 41 feminist (a man)
wy-|gad|-any 0 glib, never lost for words (informal) <gadać ~PART:ny #out
schylać 57 to bow (one’s head); (się) to bend down =schylić
we-|tk|-nąć 87 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
wiwatować 153 to cheer
zrzekać 89 (się) to renounce, give up =zrzec
za-|tweet|-ować 92 to tweet <tweetować =tweetować ~ASP:pf
Brazylij|-ka 1 Brazilian (woman) <Brazylijczyk ~SFX:fem
dent|-yst|-ka 1 dentist (a woman) <dentysta ~SFX:fem
kłót|-liwy 40 quarrelsome <kłócić ~ADJ:liwy
po-|gnieść 274 to crumple <gnieść =gnieść #done
sond|-ować 108 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 144 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
za-|kłopot|-any 0 embarrassed, puzzled <zakłopotać ~PART:ny #make|trouble
nie-|ostrożn|-ość 9 carelessness <ostrożność ~ADJ:neg
diabetyk 16 diabetic
skorek 121 earwig
z-|dmuch|-nąć 349 to blow out (a candle) <dmuchnąć #off
z-|syp 4 rubbish chute <zsypać #down
pn|-iak 18 tree stump <pień #|thing
pod-|kusić 446 to tempt <kusić #(faded)
po-|kruszyć 181 to crumble, to crush <kruszyć =kruszyć ~ASP:pf
leźć 672 to trudge, crawl (informal)
prze-|dłuż|-acz 60 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
z-|głodn|-ieć 139 to get hungry <głodnieć =głodnieć ~VRB:eć #done|hungry|become
po-|syp|-ywać 196 to sprinkle <posypać =posypać ~ASP:ipf
falafel 584 falafel
rozsuwać 101 to draw apart, open (curtains) =rozsunąć
trut|-ka 1 poison (for rats) <truć ~NOM:ek
obrzydzić 52 to put (someone) off =obrzydzać
na-|ostrz|-yć 181 to sharpen <ostrzyć =ostrzyć #done
strach|-liwy 40 timid, easily scared <strach ~ADJ:liwy
tatuować 105 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
Estoń|-czyk 16 Estonian (a man) <Estonia ~SFX:inhab
odgadywać 174 to guess (rightly) =odgadnąć
u-|lepić 301 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 162 quick
Europej|-ka 1 European (woman) <Europejczyk ~SFX:fem
po-|puścić 453 to loosen; to let up <puścić =popuszczać #a little|let go
miauczeć 690 to miaow =zamiauczeć
stękać 57 to groan, to moan =stęknąć
schładzać 101 to chill, cool =schłodzić
plam|-ić 406 to stain <plama =poplamić #|(verb)
bez-|czyn|-ny 0 idle, inactive <czynny ~ADJ:neg #without
po-|dept|-ać 444 to trample <deptać =deptać #all over|tread|(verb)
portier|-nia 31 porter’s lodge <portier ~SFX:place
agrest 88 gooseberry
przy-|szy|-wać 101 to sew on <przyszyć =przyszyć ~ASP:ipf #onto|sew|keep …ing
karcić 629 to scold, reprimand =skarcić
pod-|nóż|-ek 20 footstool <noga ~NPFX:place #under|foot|(noun)
sekund|-ka 1 a second, a moment <sekunda ~DIM:fn
krakać 653 to caw
widny 6 bright, well lit
uszczypnąć 82 to pinch <szczypać =szczypać
instruować 105 to instruct =poinstruować
Tallinn 64 Tallinn
akwizytor 29 door-to-door salesman
wz-|gardzić 242 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 35 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
wy-|dąć 957 to puff out, to fill (a sail) <dąć #out|blow
żur 26 sour rye soup
perfekcjonista 41 perfectionist
w-|syp|-ywać 954 to pour in (flour, sugar) <wsypać =wsypać ~ASP:ipf
prosię 127 piglet
nad-|u-|ży|-ć 156 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 139 (się) to age, grow older <starzeć =starzeć #done
pisnąć 241 to give a squeak <piszczeć =piszczeć
żółk|-nąć 425 to turn yellow <żółty ~VRB:eć #yellow|become
wy-|prasować 66 to iron <prasować =prasować ~ASP:pf
biwak|-ować 112 to camp <biwak ~VRB:ować
ob-|lodz|-ić 52 to cover with ice; (się) to ice over <lód #all over|ice|(verb)
rzodkiew 364 radish, daikon
roz-|gniew|-ać 271 to anger; (się) to get angry <gniewać =gniewać #starting
piknik|-owy 0 picnic <piknik ~ADJ:owy
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
o-|suwać 17 (się) to slide down, to slip <suwać =osunąć #down
transformować 188 to transform
ustatkować 10 (się) to settle down
dokuczyć 110 to tease, to annoy; to give trouble =dokuczać
Dun|-ka 1 Dane (woman) <Duńczyk ~SFX:fem
za-|wyć 156 to howl <wyć =wyć #starting
warknąć 99 to growl, snarl =warczeć
Irland|-ka 1 Irishwoman <Irlandia ~SFX:fem
od-|żyw|-ić 44 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 119 to defrost, to thaw <mrozić =rozmrażać #un-
za-|mieść 274 to sweep up <mieść =zamiatać #all over
emocjon|-ować 159 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
nad-|gonić 204 to catch up on <gonić =nadganiać #(faded)
pod-|lizać 760 (się) to suck up (to: DAT) <lizać =podlizywać #up
ceber 189 tub, wooden pail (old word)
przysunąć 165 to move (something) closer; (się) to move closer =przysuwać
do-|ładow|-ywać 564 to top up (a phone) <doładować =doładować ~ASP:ipf
rozszczepiać 57 to split =rozszczepić
szalet 8 public toilet
od-|ciskać 25 to leave (a print, a mark); to press out <odcisnąć =odcisnąć ~ASP:ipf
Egipcjan|-ka 1 Egyptian (woman) <Egipcjanin ~SFX:fem
wy-|haftować 66 to embroider <haftować =haftować #done
dziob|-ać 392 to peck <dziób #|(verb)
ślep|-nąć 888 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 57 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 99 to kneel down =klękać
przy-|patrzyć 91 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 269 to advise against <radzić =odradzać #against
na-|boż|-ny 6 pious <bóg ~ADJ:ny #on|God
imperialista 41 imperialist
z-|restartować 81 to restart <restartować =restartować #done
łaskotki 125 being ticklish; tickling
bejsbol 358 baseball
wrzasnąć 241 to yell out =wrzeszczeć
mur|-ować 105 to build in brick or stone <mur ~VRB:ować
alkohol|-icz|-ka 1 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 305 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 20 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:number #two|thousand|(adjective)
do-|ręcz|-ać 76 to deliver, hand over <doręczyć =doręczyć ~ASP:ipf #||keep …ing
pod-|kraść 445 to pilfer; (się) to sneak up <kraść =podkradać #secretly
firan|-a 5 net curtain (large) <firanka
wy-|syp|-ywać 238 to spill, to tip out <wysypać =wysypać ~ASP:ipf
wz-|braniać 28 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
ob-|lodz|-enie 3 icing, ice (on a road, on wings) <oblodzić ~NOM:vn #all over
s-|kombinować 92 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
z-|ekran|-izować 66 to film (a book) <ekranizować =ekranizować #done
moskitiera 27 mosquito net
urażać 28 to offend, to hurt <urazić =urazić
roztargniony 45 absent-minded
przelewki 125 (to nie przelewki) this is no joke
z-|więdnąć 1022 to wither, wilt <więdnąć =więdnąć #done
ochot|-nicz|-ka 1 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 10 to filter <filtrować =filtrować #through
umartwiać 57 (się) to mortify the flesh, deny oneself; to fret <martwić
wy-|smaż|-ony 45 well-done (of meat) <wysmażyć ~PART:ny #to the end|fry
przy-|patr|-ywać 299 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 774 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
huśtać 57 to swing, rock (somebody); (się) to swing
śmietn|-isko 63 rubbish tip <śmieć #rubbish|ground
lud|-ny 6 populous, crowded <lud ~ADJ:ny
remanent 8 stocktaking
Szwajcar|-ka 1 Swiss (woman) <Szwajcar ~SFX:fem
za-|telefon|-ować 92 to telephone, to call <telefonować =telefonować #done
przykręcać 101 to screw on =przykręcić
szufla 317 shovel
wy-|krzyk|-nąć 99 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
Australij|-ka 1 Australian (woman) <Australijczyk ~SFX:fem
obibok 717 idler, layabout
za-|po-|czątkow|-ywać 299 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
zrzędzić 1020 to grumble, nag
za-|mach|-nąć 99 (się) to swing (at) <machnąć #behind
waż|-ki 11 weighty <waga #weight|(adjective)
kas|-ownik 18 ticket validator <kasować ~SFX:nik
z-|nie-|czul|-ić 49 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
na-|chyl|-ać 57 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf #||keep …ing
prze-|ciec 254 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
nastrajać 28 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 799 to have a bite, to snack <kąsać #a little
za-|nucić 286 to hum (a tune) <nucić =nucić #starting
sknera 464 miser (informal)
wz-|lecieć 240 to fly up, to soar <lecieć #up
rozbawiać 28 to amuse, make laugh =rozbawić
o-|parz|-yć 14 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
Serb|-ka 1 Serb (woman) <Serb ~SFX:fem
słon|-ica 24 female elephant <słoń ~SFX:fem
ś-|ciekać 106 to drip, to run down <ściec =ściec ~ASP:ipf
zapędzać 28 to drive (somewhere), chase =zapędzić
roz-|prost|-ować 10 to straighten, stretch (one’s legs) <prostować ~VRB:ić #apart|straight|make
rumiany 822 rosy, ruddy
Austr|-iacz|-ka 1 Austrian (woman) <Austriak ~SFX:fem
trącać 28 to nudge, to touch lightly =trącić
za-|gospodarow|-ywać 467 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
wyświadczyć 14 to do (somebody a favour) =wyświadczać
nie-|dogodny 0 inconvenient <dogodny ~ADJ:neg
prze-|kroić 801 to cut through, to cut in two <kroić #through
farmaceut|-ka 1 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 25 to seek (advice) <sięgać =zasięgnąć #(faded)
na-|rzecz|-e 90 dialect <rzec #(faded)|speak
daltonista 41 colour-blind person
za-|improwizować 66 to improvise <improwizować =improwizować #done
Rumun|-ka 1 Romanian (woman) <Rumun ~SFX:fem
korumpować 112 to corrupt =skorumpować
merdać 28 to wag (its tail)
pod-|pi|-ty 65 tipsy <podpić ~PART:ny #a little|drink
z-|dzwonić 255 (się) to talk on the phone, give each other a ring (informal) <dzwonić #together
zasunąć 165 to draw, close (curtains, a bolt) =zasuwać
za-|manifest|-ować 81 to demonstrate, to show <manifestować =manifestować ~ASP:pf
blefować 112 to bluff
ob-|wiesić 437 to hang (something) all round, to deck <wieszać =obwieszać
u-|warzyć 14 to brew <warzyć =warzyć ~ASP:pf
przy-|rastać 28 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
sezam|-owy 0 sesame <sezam ~ADJ:owy
od-|cedzić 269 to strain, to drain (pasta) <cedzić =odcedzać #away
za-|pożycz|-ać 25 to borrow (a word, an idea); (się) to run into debt <zapożyczyć =zapożyczyć ~ASP:ipf #(faded)|borrow|keep …ing
roz-|głos|-ić 446 to spread (news), to make public <głosić =rozgłaszać #to many
prze-|jawić 183 to display, to manifest <jawić =przejawiać #through
za-|kpić 243 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 106 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 25 to infect, to contaminate <zakazić =zakazić
rozsunąć 96 to draw apart, open (curtains) =rozsuwać
po-|siać 268 to sow, to spread <siać =siać ~ASP:pf
po-|bujać 120 to rock for a while <bujać =bujać ~ASP:pf
Meksykan|-ka 1 Mexican (woman) <Meksykanin ~SFX:fem
maszynistka 1 typist <maszyna
wy-|meldować 81 (się) to check out <meldować =wymeldowywać #out
zdyszany 0 out of breath
czepić 193 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 27 tempura
chybiać 89 to miss (a target) =chybić
prze-|sąd|-ny 6 superstitious <przesąd ~ADJ:ny #beforehand|judgement|of …
za-|pomin|-al|-ski 11 forgetful <zapominać #behind|remember||given to …
separować 224 to separate =odseparować
synoptyk 16 weather forecaster
zaćmić 39 to eclipse, outshine =zaćmiewać
niknąć 712 to fade, to disappear =zniknąć
za-|chichotać 340 to giggle <chichotać =chichotać #starting
pustoszeć 347 to empty, become deserted <pusty =opustoszeć
za-|piać 281 to crow <piać =piać #starting
wryty 65 (jak wryty) rooted to the spot
wy-|głup|-ić 193 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
po-|sil|-ić 341 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłonić 255 (się) to bow; to greet =kłaniać
grom|-ić 606 to rebuke, to thunder at; to crush (an enemy, a team) <grom #|(verb)
roz-|mijać 28 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 979 to blow (a horn) <dąć #starting|blow
kłapać 392 to snap, to flap
za-|meldowa|-nie 326 registration of residence <zameldować ~NOM:vn
suwać 28 to slide, to shuffle
sznur|-ować 105 to lace up <sznur =zasznurować ~VRB:ować
zaludniać 57 to populate =zaludnić
śnież|-yć 481 to snow <śnieg #snow|(verb)
Hindus|-ka 1 Indian (woman from India) <Hindus ~SFX:fem
s-|karcić 280 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 28 to sadden; (się) to become sad <zasmucić =zasmucić ~ASP:ipf #done|sadden|keep …ing
szczątek 20 remnant, fragment
roz-|mraż|-ać 57 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf #||keep …ing
restartować 112 to restart =zrestartować
u-|tyć 156 to put on weight <tyć =tyć #done
wulkanizacja 2 tyre repairs; vulcanisation
czerwien|-ić 549 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
u-|trącić 286 to knock off; (informal) to scupper, to block <trącić =utrącać
buchnąć 99 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 980 to whistle <gwizdać =gwizdać #starting
nowelizować 713 to amend (a law) =znowelizować
zelżeć 139 to ease off, let up (bookish)
rehabilitować 288 to rehabilitate =zrehabilitować
za-|grzmieć 493 to thunder (once), to boom <grzmieć =grzmieć #suddenly
Turcz|-ynka 1 Turk (woman) <Turek ~SFX:fem
za-|drwić 243 to mock, jeer (at: z) <drwić =drwić #done
dom|-o-|krąż|-ca 42 door-to-door salesman, pedlar <dom ~CMP:compound #house||circle
przy-|s|-nąć 241 to doze off, to nod off #a little|sleep|(verb)
za-|ciekaw|-iać 28 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf #||keep …ing
do-|słyszeć 303 to catch, hear properly <słyszeć #as far as
po-|farb|-ować 66 to dye <farbować =farbować #done
odraczać 57 to postpone, adjourn (formal) =odroczyć
na-|radz|-ać 28 (się) to confer, to talk a matter over <naradzić =naradzić ~ASP:ipf #||keep …ing
mrużyć 267 to screw up (one’s eyes) =zmrużyć
prze-|zwać 804 to call names, to nickname <zwać =przezywać #over again
haust 88 gulp
do-|kańcz|-ać 89 to finish, to complete <dokończyć =dokończyć ~ASP:ipf #||keep …ing
samoobsługa 48 self-service <obsługa
za-|my|-dl|-ić 432 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
przysuwać 89 to move (something) closer; (się) to move closer =przysunąć
Chorwat|-ka 1 Croat (woman) <Chorwat ~SFX:fem
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 120 to bark, give a bark <szczekać =szczekać ~ASP:pf
uniezależniać 89 to make independent =uniezależnić
Białorusin|-ka 1 Belarusian (woman) <Białorusin ~SFX:fem
dozwalać 28 to allow, to permit <dozwolić =dozwolić
klapek 20 flip-flop, slider
Litwin|-ka 1 Lithuanian (woman) <Litwin ~SFX:fem
par|-o-|statek 23 steamship <statek ~CMP:compound #steam||ship
u-|baw|-ić 193 to amuse (greatly); (się) to have a good laugh <bawić #done
kłopot|-ać 642 to trouble; (się) to worry (bookish) <kłopot #|(verb)
ś-|ciemn|-ić 328 to fib (informal); to darken; (się) to get dark <ciemny =ściemniać ~VRB:ić #down
strzykać 28 to squirt; to twinge
policzk|-ować 112 to slap in the face <policzek =spoliczkować ~VRB:ować
po-|czerwien|-ieć 139 to go red, flush <czerwienieć =czerwienieć #done
za-|czaić 978 (się) to lie in wait; to get it, to understand (informal) <czaić =czaić #done
wagar|-ować 112 to play truant <wagary ~VRB:ować
Arab|-ka 1 Arab (woman) <Arab ~SFX:fem
ze-|złościć 469 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 28 to agitate, outrage =wzburzyć
plunąć 165 to spit <pluć =pluć
po-|puszczać 28 to loosen; to let up <puszczać =popuścić #a little|let go
do-|praw|-iać 101 to season (food) <doprawić =doprawić ~ASP:ipf #||keep …ing
roz-|gląd|-nąć 99 (się) to look around (in the south, for rozejrzeć się) =rozglądać ~PFX:roz #around|look
gwar|-ny 6 noisy, bustling <gwar ~ADJ:ny
mam|-iny 0 mum’s <mama #mum|of …
Wietnam|-ka 1 Vietnamese (woman) <Wietnam ~SFX:fem
podbiał 38 coltsfoot
ideogram 4 ideogram
s-|tchórz|-yć 91 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 112 to spell <litera =przeliterować ~VRB:ować
wzdrygnąć 99 (się) to flinch, shudder =wzdrygać
zaplatać 57 to braid, to weave =zapleść
za-|tłocz|-yć 14 to crowd, to cram full <tłoczyć #full
wy-|zyskać 100 to exploit; to make good use of <zyskać =wyzyskiwać #out
goł|-o-|ledź 177 black ice <lód ~CMP:compound #bare||ice
za-|budow|-ywać 131 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
u-|czu|-l|-ić 49 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
Słowacz|-ka 1 Slovak (woman) <Słowak ~SFX:fem
po-|pieścić 453 to caress <pieścić =pieścić ~ASP:pf
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
ról|-ka 1 small part, bit part <rola ~DIM:fn
za-|pleść 274 to braid, to weave <pleść =pleść ~ASP:pf
po-|krzywdzić 52 to wrong, to treat unfairly (bookish) <krzywdzić #done
podwijać 28 to roll up, tuck up =podwinąć
po-|sil|-ać 28 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf #||keep …ing
esperant|-ysta 41 Esperantist <esperanto ~INTL:ista
za-|strajk|-ować 92 to go on strike <strajkować =strajkować #starting
za-|skarż|-ać 57 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf #||keep …ing
Szkot|-ka 1 Scot (woman) <Szkot ~SFX:fem
arogant 43 arrogant man
na-|wyk|-nąć 144 to get used to =nawykać #into the habit|used to|(verb)
prze-|wij|-ak 18 baby-changing table <przewijać #||thing
dojadać 28 to finish eating =dojeść
ekran|-izować 288 to film (a book) <ekran =zekranizować ~VRB:ować
roz-|minąć 165 (się) to miss each other; to diverge <minąć =rozmijać #apart
u-|farb|-ować 66 to dye <farbować =farbować #done
wy-|dobrz|-eć 139 to get better, recover <dobry ~VRB:eć #to the end
natto 37 natto (fermented soya beans)
Afrykan|-ka 1 African (woman) <Afrykanin ~SFX:fem
kociątko 56 little kitten <kot
wzdrygać 28 (się) to flinch, shudder =wzdrygnąć
nie-|solidny 0 unreliable, shoddy <solidny ~ADJ:neg
od-|cedzać 57 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 66 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 299 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 196 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 112 to count, to reckon (old word)
na-|radz|-ić 269 (się) to confer, to talk a matter over <radzić =naradzać #(faded)
za-|chmurz|-yć 14 (się) to cloud over <chmura #(faded)||(verb)
imigrować 159 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sond|-ować 92 to probe, to sound out <sondować =sondować ~ASP:pf
o-|sol|-ony 45 salted <sól #||(adjective)
wy-|klin|-ać 28 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
Portugal|-ka 1 Portuguese (woman) <Portugalia ~SFX:fem
zmierzchać 28 (się) to get dark, at dusk
wy-|smażyć 181 to fry through; to cook up (a text, informal) <smażyć #to the end
od-|działać 120 to affect, to have an effect (on: na) <działać =oddziaływać
Bułgar|-ka 1 Bulgarian (woman) <Bułgar ~SFX:fem
wymeldowywać 167 (się) to check out =wymeldować
prze-|gapiać 28 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 91 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 28 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 458 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
do-|jeść 562 to finish eating <jeść =dojadać #to the end
żądlić 1026 to sting =użądlić
wyświadczać 28 to do (somebody a favour) =wyświadczyć
dżonka 1 junk (a Chinese boat)
prze-|sol|-ić 305 to put too much salt in <solić #too much
u-|tuczyć 181 to fatten <tuczyć =tuczyć #done|fatten
otrząsać 28 (się) to shake off, recover (from: z) =otrząsnąć
zmorzyć 1016 to overcome (of sleep)
lapoń|-ski 11 Lappish, of Lapland <Laponia ~ADJ:ski
ze-|mleć 1002 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
o-|gradzać 57 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
Eston|-ka 1 Estonian (woman) <Estończyk ~SFX:fem
wy-|kolej|-ać 28 to derail (a train); (się) to go off the rails <wykoleić =wykoleić ~ASP:ipf #out|track|keep …ing
po-|łaskotać 340 to tickle <łaskotać =łaskotać #a little
roz-|pogodz|-ić 820 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 28 to turn down (the sound) =ściszyć
po-|grom|-ić 193 to crush, to rout (bookish) <gromić #(faded)
zaćmiewać 28 to eclipse, outshine <zaćmić =zaćmić
o-|dzie|-wać 28 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 92 to keep an eye on for a while <pilnować #a while
mieść 692 to sweep (rare)
Gruzin|-ka 1 Georgian (woman) <Gruzin ~SFX:fem
skażać 57 to contaminate =skazić
przy-|kaz|-ywać 167 to instruct, to enjoin (bookish) <przykazać =przykazać ~ASP:ipf
Łotysz|-ka 1 Latvian (woman) <Łotysz ~SFX:fem
Ormian|-ka 1 Armenian (woman) <Ormianin ~SFX:fem
za-|gotow|-ywać 167 to bring to the boil <zagotować =zagotować ~ASP:ipf
kaszl|-ać 632 to cough (more often kaszleć) <kaszel #|(verb)
szczękać 28 to clatter, clank; to chatter (of teeth)
z-|sypać 348 to pour down (something dry) <sypać #down
ankiet|-ować 288 to poll, to survey <ankieta ~VRB:ować
cedzić 295 to strain; to drawl
esperan|-cki 11 Esperanto <esperanto ~ADJ:ski
głodn|-ieć 396 to get hungry <głodny =zgłodnieć ~VRB:eć #hungry
guzdrać 28 (się) to dawdle (informal)
Island|-ka 1 Icelander (woman) <Islandia ~SFX:fem
mebl|-ować 323 to furnish <mebel =umeblować ~VRB:ować
nadganiać 28 to catch up on =nadgonić
na-|my|-dl|-ić 432 to soap, to lather <mydlić =mydlić ~ASP:pf
na-|wykać 28 to get used to <nawyknąć =nawyknąć ~ASP:ipf
niejednokrotny 0 repeated
ob-|wieszać 28 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 295 to lead round, to outline <wodzić #around
od-|holow|-ywać 167 to tow away <odholować =odholować ~ASP:ipf
pod-|pi|-ć 761 (sobie) to have a drop too much <pić #a little
postrzec 455 to perceive =postrzegać
prywat|-yzować 323 to privatise <prywatny =sprywatyzować ~VRB:ować
prze-|czuć 156 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|ocz|-ać 28 to overlook <przeoczyć =przeoczyć ~ASP:ipf #||keep …ing
przeważny 0 predominant
przeziębiać 28 (się) to catch a cold <przeziębić =przeziębić
rozpogadzać 28 (się) to clear up (of the weather) =rozpogodzić
rzezać 28 to cut, to carve (old word)
stęk|-nąć 99 to give a groan <stękać =stękać ~VRB:once #groan
ś-|ciec 254 to drip, to run down <ciec =ściekać
u-|trącać 28 to knock off; (informal) to scupper, to block <utrącić =utrącić ~ASP:ipf
w-|płat|-o-|mat 8 cash deposit machine <wpłata ~CMP:compound #in|pay||machine
wz-|bronić 350 to forbid (formal) <bronić =wzbraniać #(faded)
za-|czerp|-ywać 167 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 303 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 120 to blink <mrugać =mrugać #starting
za-|skrzypieć 485 to creak, squeak <skrzypieć =skrzypieć #starting
za-|świecać 28 to switch on (a light) <zaświecić =zaświecić ~ASP:ipf
za-|zięb|-iać 28 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 243 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 3 a cold <zaziębić ~NOM:vn
`,
families: `
trzeci 55
czwarty 65
piąty 65
szósty 80
siódmy 0
ósmy 1032
dziewiąty 65
dziesiąty 65
jedenasty 80
dwunasty 80
piętnasty 80
dwudziesty 80
pięćdziesiąty 65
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
fizyka 22
fizyk 16
polityka 22
polityk 16
muzyk 16
informatyka 22
informatyk 16
historyk 16
elektryk 16
mechanik 16
technika 22
fabryka 22
praktyka 22
krytyka 22
psychologia 2
psycholog 355
biolog 1033
kardiolog 190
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
wtorek 23
czwartek 23
luty 1034
kwiecień 1035
czerwiec 142
lipiec 142
sierpień 273
wrzesień 426
październik 18
listopad 427
grudzień 1036
wigilia 2
opłatek 20
kolęda 34
pasterka 1
choinka 1
sylwester 412
żyletka 1
adidasy 74
ksero 1037
król 95
krawat 337
indyk 62
finka 1
japonki 125
węgierka 1
kajzerka 1
sylwetka 1
mecenas 53
judasz 358
pomidor 50
kalafior 50
szlafrok 18
wihajster 189
rynek 23
ratusz 60
burmistrz 95
kantor 26
dywan 4
parasol 141
szlachta 19
żegnać 7
obcas 64
warsztat 8
sztuka 22
ogórek 20
kanapka 1
lunatyk 16
karawan 4
paragon 4
prezerwatywa 5
lektura 27
dres 4
pasta 232
data 19
transparent 8
magazyn 4
recepta 19
angina 5
baton 1038
kran 4
hazard 30
konfident 43
kamera 27
smoking 13
fart 484
but 149
post 88
wyjście 33
wejście 33
przejście 33
podejście 33
wschód 70
zachód 70
przychód 70
dochód 70
schody 74
obchody 74
chodnik 18
przechodzień 1039
pochodzenie 3
wyjazd 133
przyjazd 133
odjazd 133
dojazd 133
przejazd 133
zjazd 133
wjazd 133
objazd 133
najazd 133
pojazd 133
jazda 402
zajazd 133
podjazd 133
wniosek 23
donos 4
przenośnia 31
przenośny 0
nosze 1040
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 496
pisarz 36
pisemny 0
rękopis 4
czasopismo 496
popis 4
zadanie 3
zdanie 3
wydanie 3
podanie 3
dodatek 23
wydatek 23
sprzedaż 72
dane 1041
sprzedawca 42
nadawca 42
podatek 23
wydawca 42
przydatny 6
układ 30
wykład 30
przekład 30
zakład 30
skład 30
rozkład 30
wkład 30
przykład 30
wykładowca 42
zakładka 1
okładka 1
odpowiedź 177
opowiadanie 3
rozmowa 93
zamówienie 3
wymowa 93
umowa 93
wypowiedź 177
zapowiedź 177
mowa 93
zmowa 93
wymówka 1
wybory 74
zbiór 77
odbiór 77
ubranie 3
przebranie 3
odbiorca 42
zebranie 3
powstanie 3
postój 497
stan 4
stanowisko 63
rozstanie 3
odkrycie 33
pokrywka 1
kryjówka 1
napój 98
picie 33
pijany 0
pijak 16
napiwek 23
przeżycie 33
żywy 40
żywność 9
użytkownik 16
odbicie 33
rozbitek 75
zabójca 42
boisko 63
przebój 98
podbój 98
nabój 497
wybój 98
dowód 70
przewód 70
przewodnik 16
bezprzewodowy 0
rozwód 70
zawód 70
powód 70
wprowadzenie 3
przeprowadzka 1
zawody 74
zawodnik 16
wojewoda 498
województwo 15
myśl 1042
pomysł 184
wymysł 184
przemysł 184
domysł 184
namysł 184
zmysł 184
umysł 184
bezmyślny 0
przesyłka 1
wysyłka 1
poseł 1043
płyn 4
wpływ 4
przypływ 4
odpływ 4
upływ 4
pływalnia 31
płynny 6
wyciąg 13
ciąg 13
przeciąg 13
ściąga 48
czytanie 3
czytelnik 16
czytelnia 31
czytelny 6
nieczytelny 0
robota 373
robotnik 16
zarobki 330
wyrób 214
przeróbka 1
podróbka 1
wygląd 30
przegląd 30
przeglądarka 1
pogląd 30
światopogląd 30
wgląd 30
zakupy 74
wykup 4
kupiec 124
przekupny 0
okup 4
uczeń 1044
nauka 22
naukowiec 124
uczelnia 31
nauczka 1
mydło 114
zmywarka 1
myjnia 31
umywalka 1
mycie 33
przesiadka 1
osiedle 332
posiedzenie 3
siedzenie 3
siedziba 5
posada 34
zasada 34
przesada 34
obsada 34
osada 34
osad 30
sad 30
postawa 5
wystawa 5
przedstawienie 3
przedstawiciel 117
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
następca 42
wstęp 4
przystępny 6
zastępca 42
postęp 4
ustępstwo 15
odstęp 4
dostęp 4
dostępny 6
podstęp 4
podstępny 6
przestępca 42
przestępstwo 15
przestępny 0
bieg 13
przebieg 13
zbieg 13
zabieg 13
obieg 13
ubiegły 47
biegacz 36
biegły 143
biegun 64
biegunka 1
rzut 8
rzutnik 18
wyrzut 8
odrzutowiec 142
zarzut 8
narzuta 19
przerzutka 1
rozrzutny 6
zrzutka 1
wypadek 23
przypadek 20
przypadkowy 0
spadek 23
upadek 23
wpadka 1
napad 30
odpady 74
opady 74
spadochron 4
powrót 245
zwrot 8
zwrotka 1
zwrotnik 18
odwrót 245
odwrotny 0
przewrót 245
wywrotka 1
zawrót 245
obrót 245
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
zajęcie 33
przyjęcie 33
przyjemny 6
przyjemność 9
wyjątek 23
pojęcie 33
pojemnik 18
ujemny 0
wynajem 431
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
włamywacz 36
odcinek 20
wycinek 20
przecinek 20
cięcie 33
związek 23
rozwiązanie 3
obowiązek 23
obowiązkowy 0
więzień 1045
więzienie 3
więź 177
wiązanka 1
połączenie 3
włącznik 18
załącznik 18
łącznik 18
łącze 90
podział 38
oddział 38
wydział 38
rozdział 38
przedział 38
przydział 38
udział 38
dział 38
działka 1
dzielnica 24
zmiana 5
zmienny 6
zamiana 5
zamiennik 18
wymiana 5
odmiana 5
przemiana 5
waga 48
uwaga 48
odwaga 48
odważny 6
przewaga 48
powaga 48
poważny 6
równowaga 48
znany 0
nieznany 0
znajomy 0
znajomość 9
uznanie 3
wyznanie 3
zeznanie 3
znawca 42
znak 13
znaczenie 3
przeznaczenie 3
znaczek 20
odznaka 22
oznaka 22
jednoznaczny 0
wspomnienie 3
upominek 23
niezapomniany 0
pomnik 18
pamięć 9
pamiątka 1
pamiętnik 18
prawy 40
prawo 15
prawda 34
prawnik 16
poprawny 6
sprawny 6
poprawka 1
naprawa 5
sprawa 5
sprawca 42
wyprawa 5
przyprawa 5
odprawa 1046
uprawa 5
oprawa 5
przeprawa 5
rozprawa 5
wprawa 5
ród 70
odrodzenie 3
rodzice 1047
rodzina 5
rodzinny 0
rodzeństwo 15
rodzaj 61
naród 70
narodowy 0
przyroda 107
uroda 34
poród 70
rodak 16
gra 315
gracz 36
nagranie 3
wygrana 155
rozgrywka 1
dogrywka 1
początek 23
początkowy 0
początkujący 21
domek 23
domowy 0
domownik 16
bezdomny 0
domator 29
rączka 1
ręczny 0
ręcznik 18
rękaw 64
rękawiczka 1
nóżka 1
nożny 0
nogawka 1
głowa 93
główka 1
główny 6
łamigłówka 1
kawiarnia 31
kawka 1
kawowy 0
kawiarka 1
księga 462
książeczka 1
księgarnia 306
księgowy 0
księgowość 9
lód 70
lody 74
lodowisko 63
lodowaty 65
lodowiec 142
lodziarnia 31
wódka 1
wodny 0
wodnisty 80
podwodny 0
wodospad 30
piekarz 36
piekarnia 31
piekarnik 18
pieczywo 15
pieczony 45
lek 13
lekarstwo 15
młodość 9
młodzież 72
młodziutki 11
starość 9
starzec 1048
staruszek 75
czysty 109
czystość 9
nieczysty 80
biel 253
białawy 0
białko 56
ziemia 1049
ziemniak 175
ziemski 11
podziemny 0
cudzoziemiec 124
słońce 68
słoneczko 56
słoneczny 6
słonecznik 18
pracownik 16
pracownia 31
pracowity 118
pracodawca 42
bezrobotny 0
gotowanie 3
gotowany 0
gotówka 1
Polka 1
polszczyzna 113
kwiaciarnia 31
cukiernia 31
sypialnia 31
jadalnia 31
pralnia 31
poczekalnia 31
przebieralnia 31
wypożyczalnia 31
kopalnia 306
lotnisko 63
kąpielisko 63
targowisko 63
ognisko 63
schronisko 63
środowisko 63
psisko 63
kocisko 63
chłopisko 1050
domisko 63
psina 5
pralka 1
drukarka 1
ładowarka 1
koparka 1
suszarka 1
wyszukiwarka 1
odkurzacz 60
otwieracz 60
zapalniczka 1
budzik 18
czajnik 18
kucharz 36
malarz 36
bramkarz 36
ogrodnik 16
kierownik 16
urzędnik 16
rolnik 16
rolnictwo 15
słuchacz 36
tłumacz 36
właściciel 117
kierowniczka 1
sprzedawczyni 213
koleżanka 1
przyjaciółka 1
królowa 155
Amerykanin 210
Amerykanka 1
Warszawiak 16
Krakowianin 151
Niemiec 124
mieszkaniec 231
Europejczyk 16
radość 9
wolność 9
szybkość 9
wysokość 9
ciemność 9
samotność 9
przeszłość 9
wiadomość 9
bogactwo 15
dzieciństwo 15
królestwo 15
małżeństwo 15
sąsiedztwo 15
lenistwo 15
kotek 121
piesek 121
stolik 18
kluczyk 18
kwiatek 20
okienko 56
piwko 56
kartka 1
łyżeczka 1
serduszko 56
jabłuszko 56
oczko 56
myszka 1
Janek 75
Gosia 211
Kuba 1051
Bartek 75
Ola 393
Basia 211
Zosia 211
Wojtek 75
Ania 435
mamusia 211
tatuś 1052
pomidorowa 209
ogórkowa 209
grzybowa 209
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
brodaty 65
skrzydlaty 65
piaszczysty 80
mglisty 109
górzysty 109
gadatliwy 40
cierpliwy 40
płaczliwy 40
troskliwy 40
wątpliwy 40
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
najlepszy 138
malutki 11
cichutki 11
zielonkawy 0
słodkawy 0
szarawy 0
śpiący 21
latający 21
pracujący 21
interesujący 21
męczący 21
niepalący 21
wierzący 21
tonący 21
płaczący 21
zamknięty 65
otwarty 65
smażony 45
zepsuty 65
listonosz 36
śrubokręt 337
korkociąg 13
gwiazdozbiór 77
językoznawca 42
krwiodawca 42
Wielkanoc 72
wszechświat 1053
popołudnie 68
przedpołudnie 68
przedwojenny 0
powojenny 0
przedszkole 332
przedpokój 449
przedmieście 33
podziemie 68
podręcznik 18
zagranica 24
zagraniczny 0
Pomorze 90
współpraca 24
współlokator 29
pradziadek 75
prawnuk 187
arcydzieło 391
nadwaga 48
nadgodziny 83
przeciwbólowy 0
mianownik 18
dopełniacz 60
celownik 18
biernik 18
narzędnik 18
miejscownik 18
wołacz 60
rzeczownik 18
czasownik 18
przymiotnik 18
przysłówek 20
zaimek 20
podmiot 8
przedmiot 8
taki 11
niektóry 166
nijaki 11
wszelki 11
wszechstronny 6
wszechmogący 21
powszechny 6
powszedni 290
jakość 9
ilość 9
bylejakość 9
nicość 9
tożsamość 9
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
śpioch 95
leniuch 95
łasuch 1054
maluch 221
kłamczuch 95
pieszczoch 95
grubas 53
brudas 53
mądrala 2
gaduła 115
cwaniak 16
dzieciak 1055
biedak 16
nudziarz 36
szczęściarz 36
pechowiec 124
prośba 1056
groźba 1057
służba 5
liczba 5
wróżba 5
rzeźba 5
modlitwa 5
bitwa 250
gonitwa 5
ratunek 23
kierunek 23
szacunek 23
pakunek 23
podarunek 23
poczęstunek 23
opatrunek 23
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
kocię 127
kociak 62
szczeniak 62
kurczę 127
kurczak 62
kaczątko 56
lwiątko 56
słoniątko 56
niedźwiadek 121
pisklę 127
zwierzę 127
niemowlę 127
psi 55
koci 55
ptasi 55
wilczy 21
lwi 55
krowi 55
kozi 55
kurzy 21
rybi 55
lisi 55
koński 11
żółwi 55
boży 21
żartować 289
nocować 46
planować 12
kopiować 12
telefonować 46
parkować 46
głodować 188
skanować 12
lajkować 112
królować 188
panować 46
całować 12
żałować 108
darować 86
realizować 12
krzyknąć 99
kichnąć 82
mrugnąć 82
machnąć 82
kliknąć 82
kopnąć 87
stuknąć 87
ziewnąć 82
dmuchnąć 82
szepnąć 99
dotknąć 87
trzasnąć 1058
zerknąć 82
błysnąć 241
bywać 25
miewać 28
jadać 101
sypiać 25
pijać 495
czytywać 167
widywać 131
chadzać 28
siadywać 167
wieszać 7
powiesić 97
sadzać 487
poić 1059
topić 161
gasić 223
mrozić 1060
uśpić 39
gubić 161
dorosły 480
zmarły 47
przyszły 47
zeszły 47
były 47
dojrzały 128
zgniły 47
zardzewiały 47
ocalały 47
trwały 128
upadły 47
doskonały 128
dwuletni 55
pięcioletni 55
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 149
dwukropek 20
półwysep 1061
południe 68
północ 72
stulecie 68
tysiąclecie 68
stokrotka 1
stonoga 230
golibroda 498
dusigrosz 36
wiercipięta 19
włóczykij 103
obieżyświat 283
pędziwiatr 126
pasikonik 62
zawalidroga 230
czyścibut 43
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
`,
alone: `
apelować bankrutować bazować bać biec biegać bieleć biwakować blefować boleć braknąć brnąć brzmieć buchać być błyskać błyszczeć błądzić błąkać
chichotać chodzić chorować chrapać chudnąć chybiać cichnąć ciec ciemnieć ciążyć czerwienieć czołgać czuwać dbać delektować dobiec dobiegać dodzwonić
dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolegać domagać domyślić dopomóc dopłynąć dopływać dorastać dorównywać dotyczyć
dowiadywać dowiedzieć dozwalać drgać drgnąć drwić drzemać drżeć działać dziękować dzwonić dążyć eksperymentować eksplodować emigrować ewoluować
fantazjować flirtować funkcjonować gapić gasnąć ginąć gnić gospodarować graniczyć gratulować grozić grzeszyć grzmieć guzdrać głodnieć hałasować igrać
imigrować imponować imprezować ingerować interweniować istnieć iść jawić jechać jeździć jąkać jęczeć jęknąć kandydować kapać kaszlać kaszleć kazać
kibicować kichać klaskać klęczeć klękać klęknąć konać konkurować korespondować korzystać kpić krakać kroczyć krzyczeć krążyć kuleć kursować kwitnąć
kłaniać kłapać latać lecieć leźć leżeć lądować lękać maleć marudzić marznąć mawiać mdleć merdać miauczeć mieszkać migotać migrować milczeć mknąć
modlić mrugać musieć myśleć myślić móc młodnieć naczekać nadbiec nadbiegać nadchodzić nadejść nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć
najadać najść nakrzyczeć nalegać należeć namyślać namyślić napłynąć napływać naradzać naradzić narzekać nastawać nastać nastąpić następować natrafiać
natrafić nawykać nawyknąć naśmiewać niknąć nurkować obawiać obejść obfitować ocaleć odbiec odbiegać odchodzić oddychać oddziałać oddziaływać
oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać odpoczywać odpowiadać odpowiedzieć odpłynąć odpływać
odrzec odzywać odżywać odżyć opiekować opustoszeć osiadać osiąść oszaleć osłabnąć owocować oślepnąć ożywać ożyć pachnieć padać panikować patrzeć
patrzyć paść piszczeć piąć plotkować plunąć pluć pobiec pobiegać pobyć pochodzić poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać
podjeżdżać podlegać podlizać podlizywać podobać podpadać podpłynąć podpływać podróżować podskakiwać podskoczyć podziękować podążać podążyć pogadać
pogratulować pograć pojawiać pojawić pojechać pojeździć polec polecieć polegać polować pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć
popatrzyć popisywać popracować popłacać popłakać popłynąć popływać porozmawiać porozumiewać porozumieć posiedzieć poskarżyć poskutkować pospacerować
pospać postarać postarzeć postąpić postępować posługiwać posłużyć potknąć potrwać powiać powiewać powracać powrócić powróżyć powstawać powstać
powędrować pozbywać pozbyć pozostawać pozostać pozwalać pozwolić pościć poślizgnąć pośmiać pracować promieniować przechadzać przechodzić przeciekać
przeciwdziałać przeczyć przedostawać przedostać przejść przemawiać przemijać przeminąć przemknąć przemówić przepadać przepaść przesiadać przesiąść
przestać przeszkadzać przeszkodzić przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przydarzać przydarzyć przyglądać przyjaźnić
przyjechać przyjeżdżać przyjrzeć przyjść przylatywać przylecieć przynależeć przypadać przypatrywać przypatrzyć przypaść przypłynąć przypływać
przyrastać przysnąć przystanąć przystawać przystać przystąpić przystępować przysłuchiwać przysługiwać przysłużyć przytrafiać przytrafić przytyć
przywyknąć puchnąć pukać pustoszeć pyskować pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować rezygnować rosnąć rozbiec rozbiegać
rozchodzić rozejrzeć rozejść rozglądać rozglądnąć rozkazać rozkazywać rozkwitać rozmawiać rozmijać rozminąć rozmyślać rozpaczać rozpadać rozpływać
rozstawać rozstać rozumować runąć ryczeć rywalizować ryzykować rzygać ręczyć schnąć schodzić schudnąć siadać siedzieć sikać siwieć siąść sięgać
sięgnąć skakać skinąć skoczyć skorzystać skrzypieć skutkować skłamać spacerować spadać spać spaść splunąć spoczywać spocząć spodobać spoglądać
spojrzeć sprostać sprzeciwiać sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać srać stanąć starać starczać starczyć startować starzeć
stawać stać stchórzyć stopnieć strajkować strzykać stygnąć stąpać stąpić stękać stęknąć swędzieć szaleć szczekać szczękać szkodzić szumieć słabnąć
służyć słynąć tchórzyć tkwić tonąć topnieć towarzyszyć troszczyć trudnić trwać tweetować twierdzić tyć tęsknić uchodzić ucichnąć uciec uciekać
uczestniczyć ufać ujść ukłonić ulec ulegać ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać uprzeć upłynąć upływać usiedzieć
usiąść usiłować usnąć ustawać ustać utknąć utonąć utyć uwierzyć uśmiechać użalać wagarować walczyć warczeć wariować warknąć wałęsać wbiec wbiegać
wchodzić wejść westchnąć wiać widnieć wierzyć wisieć wiwatować więdnąć wjechać wjeżdżać wkraczać wkradać wkraść wkroczyć wkupić wkupywać wlatywać
wlecieć wleźć wojować woleć wpadać wpłynąć wpływać wrzasnąć wrzeszczeć wrzeć wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować
wstawać wstać wstąpić wstępować wybiec wybiegać wybrnąć wybrzydzać wybuchać wybuchnąć wychodzić wyciec wyciekać wydarzać wydobrzeć wyemigrować wygasać
wygasnąć wygłupiać wygłupić wyjechać wyjrzeć wyjść wykraczać wylecieć wyleźć wylądować wymierać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść
wypłynąć wypływać wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysypiać wytrwać wyzdrowieć wyć
wyłazić wzbierać wzdychać wzejść wzlecieć wzrastać wzrosnąć wątpić wędkować wędrować włazić zaapelować zabiegać zaboleć zabraknąć zabrzmieć zabłysnąć
zabłądzić zachichotać zachodzić zachorować zaczekać zadośćuczynić zadrwić zadrżeć zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć zagłosować
zaimponować zaistnieć zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć zamiauczeć zamilknąć zamrugać zanikać zaniknąć zanurkować zaopiekować
zaowocować zapadać zapanować zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć zaradzić zardzewieć zareagować zaryzykować zasiadać zasiąść
zaskrzypieć zasnąć zastrajkować zasypiać zaszczekać zaszkodzić zasługiwać zatelefonować zatroszczyć zatweetować zaufać zawahać zawyć zaśmiać
zażartować zbiec zbiegać zdechnąć zdołać zdrowieć zdrzemnąć zdychać zdzwonić zdążać zdążyć zejść zelżeć zemdleć zemrzeć zerkać zestarzeć zezwalać
zezwolić zgadzać zgasnąć zginąć zgnić zgrzeszyć zgłodnieć ziewać zjawiać zlecieć zmaleć zmartwychwstać zmierzchać znikać zniknąć zostawać zostać zrzec
zrzekać zrzędzić zsiadać zwariować zwisać zwyknąć zżywać ćwierkać łazić łysieć ściec ściekać ślepnąć ślizgać śmiać śmierdzieć świecić żalić żebrać
żeglować życzyć żyć żółknąć
`,
little: `
absolutn|-ie absolutely, completely <absolutny ~ADV:o
absurd|-aln|-ie absurdly <absurdalny ~ADV:o
acz albeit, though (literary)
aczkolwiek although, albeit (formal)
administrac|-yjn|-ie administratively <administracyjny ~ADV:o
agres|-ywn|-ie aggressively <agresywny ~ADV:o #|of …
aha aha, I see; oh yes
aktu|-aln|-ie currently, at present <aktualny ~ADV:o
akt|-ywn|-ie actively <aktywny ~ADV:o
albowiem for, because (formal)
alleluja hallelujah; (Wesołego Alleluja!) Happy Easter!
alternatyw|-n|-ie alternatively <alternatywny ~ADV:o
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
ciut a tad, a little bit (informal)
ciężej =com ciężko
ciężk|-o hard; heavily; seriously (ill) <ciężki ~ADV:o
co|rocz|-n|-ie every year, annually <coroczny ~ADV:o #every|year
cud|-own|-ie wonderfully; miraculously <cudowny ~ADV:o
cyfr|-ow|-o digitally <cyfrowy ~ADV:o
cykl|-iczn|-ie at regular intervals <cykliczny ~ADV:o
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
doprawdy really, truly (literary)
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
energy energy (of drinks)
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
gratis free, for nothing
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
kurde damn, heck (mild swear word)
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
matematycz|-n|-ie mathematically <matematyczny ~ADV:o
mater|-ialn|-ie materially, financially <materialny ~ADV:o
mechan|-iczn|-ie mechanically <mechaniczny ~ADV:o
med|-ialn|-ie in the media <medialny ~ADV:o
medycz|-n|-ie medically <medyczny ~ADV:o
mega really, super (slang)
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
nazajutrz the next day (literary)
nazbyt too, overly (literary)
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
nie-|chęt|-n|-ie reluctantly <niechętny ~ADV:o
nie-|dawn|-o recently, not long ago <dawno
nie-|dba|-l|-e carelessly, sloppily <niedbały ~ADV:o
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
nieprawdaż isn’t it?, don’t you think? (old-fashioned)
nieprzerwan|-ie without a break <nieprzerwany ~ADV:o
nie-|przy-|jem|-n|-ie unpleasantly <nieprzyjemny ~ADV:o
nie-|raz many a time, often <raz #not|once
nie-|regul|-arn|-ie irregularly <nieregularny ~ADV:o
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
odlegl|-e distantly, far away <odległy ~ADV:o
od-|mien|-n|-ie differently <odmienny ~ADV:o
odpowiedniej =com odpowiednio
odpowied|-ni|-o appropriately, accordingly; respectively <odpowiedni ~ADV:o
od-|po-|wiedz|-ialn|-ie responsibly <odpowiedzialny ~ADV:o
odrębn|-ie separately <odrębny ~ADV:o
od-|tąd from now on, since then #from|here
od-|waż|-n|-ie bravely, boldly <odważny ~ADV:o #|dare
od-|wrot|-n|-ie the other way round, conversely <odwrotny ~ADV:o
offline offline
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
prze-|sad|-n|-ie excessively, too <przesadny ~ADV:o #too much|plant|of …|-ly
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
próżn|-o in vain (literary) <próżny ~ADV:o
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
rad glad (bookish; a woman is rada, several people radzi)
rad|-oś|-n|-ie joyfully, happily <radosny ~ADV:o
radykaln|-ie radically <radykalny ~ADV:o
raptem all of a sudden; no more than, only
realn|-ie realistically; in real terms <realny ~ADV:o
region|-aln|-ie regionally <regionalny ~ADV:o
regul|-arn|-ie regularly <regularny ~ADV:o
relatywn|-ie relatively <relatywny ~ADV:o
relig|-ijn|-ie religiously <religijny ~ADV:o
retro retro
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
siedz|-ąc|-o (na siedząco) sitting down <siedzieć #sit|…-ing|-ly
siema (slang) hi <mieć
sil|-n|-ie strongly <silny ~ADV:o
silniej =com silnie
skoro since, given that; as soon as
skraj|-n|-ie extremely <skrajny ~ADV:o
skromn|-ie modestly <skromny ~ADV:o
skrupulatn|-ie meticulously <skrupulatny ~ADV:o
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
stoj|-ąc|-o (na stojąco) standing up <stać #stand|…-ing|-ly
stopni|-ow|-o gradually <stopniowy ~ADV:o
stosunk|-ow|-o relatively, comparatively <stosunek #relation|of …
strasz|-n|-ie terribly, awfully <straszny ~ADV:o
strateg|-iczn|-ie strategically <strategiczny ~ADV:o
stricte strictly (bookish)
subteln|-ie subtly <subtelny ~ADV:o
such|-o dryly; (it’s) dry <suchy ~ADV:o
sukcesywnie gradually, bit by bit (bookish)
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
winien owing (jestem ci winien: I owe you); guilty, to blame
wirtualn|-ie virtually, online <wirtualny ~ADV:o
wiz|-ualn|-ie visually <wizualny ~ADV:o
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
wtem suddenly, all at once (literary)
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
zajebiśc|-ie fucking great (vulgar, very common in slang) <zajebisty ~ADV:o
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

/* ═══════════════════════════════════════════════════════════════
   data/dictionary.js — 9621 more common words, and tables for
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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący|jąc
nm3|t|t tu towi t tem cie cie|ty tów tom ty tami tach ty
nf|ć|ć ci ci ć cią ci ci|ci ci ciom ci ciami ciach ci
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany
a|ki cy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|ujący|ując
nm3|0|0 u owi 0 iem u u|i ów om i ami ach i
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony
nn|o|o a u o em ie o|a 0 om a ami ach a
nm3|0|0 a owi 0 iem u u|i ów om i ami ach i
nm1|k|k ka kowi ka kiem ku ku|cy ków kom ków kami kach cy
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc
nm3|ek|ek ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|ta|ta ty cie tę tą cie to|ty t tom ty tami tach ty
a|y y
nf|ka|ka ki ce kę ką ce ko|ki k kom ki kami kach ki
nm3|ek|ek ku kowi ek kiem ku ku|ki ków kom ki kami kach ki
nf|a|a y y ę ą y o|e 0 om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|-|jąc
nm3|0|0 u owi 0 em ze ze|y ów om y ami ach y
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nf|a|a y ze ę ą ze o|y 0 om y ami ach y
nm1|0|0 a owi a em ze ze|zy ów om ów ami ach zy
nm3|0|0 u owi 0 em zie zie|y ów om y ami ach y
nf|a|a 0 0 ę ą 0 o|e 0 om e ami ach e
nn|cie|cie cia ciu cie ciem ciu cie|cia ć ciom cia ciami ciach cia
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nf|a|a y zie ę ą zie o|y 0 om y ami ach y
nm1|0|0 a owi a em u u|e y om y ami ach e
nn|0|0 0 0 0 0 0 0|0 0 0 0 0 0 0
nm3|ł|ł łu łowi ł łem le le|ły łów łom ły łami łach ły
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|-|jąc
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie|ony
a|y i szy
vpf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony
nm1|sta|sta sty ście stę stą ście sto|ści stów stom stów stami stach ści
nm1|a|a y y ę ą y o|y ów om ów ami ach y
nm1|t|t ta towi ta tem cie cie|ci tów tom tów tami tach ci
a|ony eni
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły|enie|ony
a|ły li
nf|ga|ga gi dze gę gą dze go|gi g gom gi gami gach gi
vpf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony
nm3|0|0 a owi 0 em ze ze|y ów om y ami ach y
nn|um|um um um um um um um|a ów om a ami ach a
nm1|0|0 a owi a em ie ie|i ów om ów ami ach i
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
nm3|0|0 u owi 0 em u u|e i om e ami ach e
a|i i
nn|ko|ko ka ku ko kiem ku ko|ka ek kom ka kami kach ka
nm1|0|0 a owi a em ie ie|owie ów om ów ami ach owie
nm3|0|0 a owi 0 em u u|e y om e ami ach e
nm2|0|0 a owi a iem u u|i ów om i ami ach i
nn|o|o a u o iem u o|a 0 om a ami ach a
nm3|0|0 u owi 0 em u u|e ów om e ami ach e
a|ty ci
nm3|0|0 a owi 0 em ie ie|y ów om y ami ach y
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|owany
nm2|0|0 a owi a em ie ie|y ów om y ami ach y
nn|e|e a u e em u e|a 0 om a ami ach a
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|ujący|ując
nm3|ód|ód odu odowi ód odem odzie odzie|ody odów odom ody odami odach ody
vpf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|ony|ący|ąc
nf|0|0 y y 0 ą y y|e y om e ami ach e
nm3|0|0 u owi 0 em u u|y ów om y ami ach y
nm3|ór|ór oru orowi ór orem orze orze|ory orów orom ory orami orach ory
npt|y||y ów om y ami ach y
nm1|ek|ek ka kowi ka kiem ku ku|kowie ków kom ków kami kach kowie
a|sty ści
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący
vpf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony
nf|a|a i i ę ą i o|e 0/i om e ami ach e
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
vpf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie
npt|y||y 0 om y ami ach y
nm3|0|0 u owi 0 em u u|e y om e ami ach e
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|-|jący|jąc|-|no
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|owany|-|ując
nm3|st|st stu stowi st stem ście ście|sty stów stom sty stami stach sty
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|ięty
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|-|jąc
nn|e|e a u e em u e|a y om a ami ach a
vpf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały
nm3|ój|ój oju ojowi ój ojem oju oju|oje ojów ojom oje ojami ojach oje
nf|owa|owa owy owie owę ową owie owo|owy ów owom owy owami owach owy
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nienie|niony
nm1|0|0 a owi a em u u|owie ów om ów ami ach owie
vpf|sić|szę sisz si simy sicie szą|ś śmy ście|sił siła siło sili siły|szenie|szony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie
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
nm2|ek|ek ka kowi ka kiem ku ku|ki ków kom ki kami kach ki
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie
nf|zna|zna zny źnie znę zną źnie zno|zny zn znom zny znami znach zny
nn|ło|ło ła łu ło łem le ło|ła eł łom ła łami łach ła
nf|ła|ła ły le łę łą le ło|ły ł łom ły łami łach ły
nm3|ń|ń nia niowi ń niem niu niu|nie ni niom nie niami niach nie
nm1|0|0 a owi a em u u|e i om i ami ach e
a|ty ci tszy
vpf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły
nf|ń|ń ni ni ń nią ni ni|nie ni niom nie niami niach nie
vipf|yć|ę ysz y ymy ycie ą|0 my cie|ył yła yło yli yły|enie|-|ący|ąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny
nm1|iec|iec ca cowi ca cem cu cu|cy ców com ców cami cach cy
npt|ki||ki ek kom ki kami kach ki
nm1|0|0 a owi a em ze ze|owie ów om ów ami ach owie
nn|ę|ę ęcia ęciu ę ęciem ęciu ę|ęta ąt ętom ęta ętami ętach ęta
a|ły li lszy
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|owanie|-|ujący|ując|-|owano
vpf|ać|ę iesz ie iemy iecie ą|ij ijmy ijcie|ał ała ało ali ały|anie|any
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc
nm3|azd|azd azdu azdowi azd azdem eździe eździe|azdy azdów azdom azdy azdami azdach azdy
nn|to|to ta tu to tem cie to|ta t tom ta tami tach ta
nf|cha|cha chy sze chę chą sze cho|chy ch chom chy chami chach chy
vipf|eć|ę ysz y ymy ycie ą|0 my cie|ał ała ało eli ały|enie|-|ący|ąc
vipf|zić|zę zisz zi zimy zicie zą|ź źmy źcie|ził ziła ziło zili ziły|zenie|zony|zący|ząc
nm3|0|0 a owi 0 em u u|e i om e ami ach e
a|zy i
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie|nięty
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|ywany|-|ując
vpf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały
nm2|0|0 a owi a em ze ze|y ów om y ami ach y
nm3|iec|iec ca cowi iec cem cu cu|ce ców com ce cami cach ce
nf|a|a ej ej ą ą ej o|e ych ym e ymi ych e
a|ły li lejszy
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|nięcie
nm3|0|0 a owi 0/a em ie ie|y ów om y ami ach y
nm2|0|0 a owi a/0 em ie ie|y ów om y ami ach y
nm3|t|t ta towi t tem cie cie|ty tów tom ty tami tach ty
a|sny śni śniejszy
nm1|in|in ina inowi ina inem inie inie|ie 0 om 0 ami ach ie
a|sny śni
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący|ując
npt|e||e i om e ami ach e
vpf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie
vpf|rzeć|rę rzesz rze rzemy rzecie rą|rzyj rzyjmy rzyjcie|arł arła arło arli arły|arcie|arty
vipf|ować|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ował owała owało owali owały|-|-|ujący
nn|ro|ro ra ru ro rem rze ro|ra er rom ra rami rach ra
vipf|ić|ię isz i imy icie ią|0 my cie|ił iła iło ili iły|ienie|iony|iący|iąc
a|ki cy szy
q|ście|ście;x/stu;v stu stu ście;x/stu;v stu/stoma stu ście;x/stu;v
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały
nf|a|a y y ę ą y o|e y om e ami ach e
a|y zy
vpf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły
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
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any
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
nm1|0|0 a owi a em zie zie|owie ów om ów ami ach owie
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|-|-|ujący|ując
vpf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły
nm3|niec|niec ńca ńcowi niec ńcem ńcu ńcu|ńce ńców ńcom ńce ńcami ńcach ńce
nf|na|na ny nie nę ną nie no|ny ien nom ny nami nach ny
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|ty|jący|jąc
nf|ora|ora ory orze orę orą orze oro|ory ór orom ory orami orach ory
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
vipf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|anie|any|iący|iąc
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie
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
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|cony|cący|cąc
nm3|ec|ec ca cowi ec cem cu cu|ce ców com ce cami cach ce
nf|oga|oga ogi odze ogę ogą odze ogo|ogi óg ogom ogi ogami ogach ogi
nm1|niec|niec ńca ńcowi ńca ńcem ńcu ńcu|ńcy ńców ńcom ńców ńcami ńcach ńcy
nf|sta|sta sty ście stę stą ście sto|sty st stom sty stami stach sty
vpf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|nie|ny|jący
vpf|ić|ę isz i imy icie ą|ij ijmy ijcie|ił iła iło ili iły|enie|ony
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie|nięty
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
vipf|ywać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|ywał ywała ywało ywali ywały|ywanie|-|ujący|ując
vpf|eźć|ozę eziesz ezie eziemy eziecie ozą|eź eźmy eźcie|ózł ozła ozło eźli ozły|ezienie|eziony|-|-|ozł
nm3|ień|ień nia niowi ień niem niu niu|nie ni niom nie niami niach nie
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały|-|any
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
vpf|ąć|ę iesz ie iemy iecie ą|ij ijmy ijcie|ął ęła ęło ęli ęły|ięcie|-|-|-|-|ięto
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|-|jący|jąc|-|no
vpf|ć|ę sz 0 my cie ą|j jmy jcie|ł ła ło li ły|enie
vpf|nić|nię nisz ni nimy nicie nią|ń ńmy ńcie|nił niła niło nili niły|nięcie|nięty
npt|i||i ów om i ami ach i
nn|e|e a u e em u e|a i om a ami ach a
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł ła ło li ły|nięcie
nf|ć|ć ci ci ć cią ci ci|cie ci ciom cie ciami ciach cie
nn|ło|ło ła łu ło łem le ło|ła ieł łom ła łami łach ła
nf|oła|oła oły ole ołę ołą ole oło|oły ół ołom oły ołami ołach oły
nm3|t|t ta/tu towi t tem cie cie|ty tów tom ty tami tach ty
vpf|ać|ię iesz ie iemy iecie ią|0 my cie|ał ała ało ali ały
nm3|ek|ek ku/ka kowi ek kiem ku ku|ki ków kom ki kami kach ki
vpf|ać|ę esz e emy ecie ą|0 my cie|ał ała ało ali ały
vpf|cieć|cę cisz ci cimy cicie cą|ć ćmy ćcie|ciał ciała ciało cieli ciały|cenie
vpf|tać|czę cesz ce cemy cecie czą|cz czmy czcie|tał tała tało tali tały
vpf|ić|ę isz i imy icie ą|0 my cie|ił iła iło ili iły
vpf|c|kę czesz cze czemy czecie ką|cz czmy czcie|kł kła kło kli kły|czenie|czony
vpf|ć|nę niesz nie niemy niecie ną|ń ńmy ńcie|ł ła ło li ły|nie
vipf|wać|ję jesz je jemy jecie ją|waj wajmy wajcie|wał wała wało wali wały|wanie|-|jący|jąc
vpf|iąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|iął ięła ięło ięli ięły|ięcie|ięty
vpf|ąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ął ęła ęło ęli ęły|ęcie|ęty
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący|żąc
vipf|eć|eję ejesz eje ejemy ejecie eją|ej ejmy ejcie|ał ała ało eli ały|enie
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
nm3|ów|ów owu owowi ów owem owie owie|owy owów owom owy owami owach owy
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
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały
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
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły
vpf|eć|ę sz 0 my cie ą|j jmy jcie|ał ała ało eli ały
vpf|ieć|ę esz e emy ecie ą|iej iejmy iejcie|iał iała iało ieli iały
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
vpf|źć|zę ziesz zie ziemy ziecie zą|ź źmy źcie|zł zła zło źli zły|-|ziony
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
nm3|ądz|ądz ądza ądzowi ądz ądzem ądzu ądzu|ądze ędzy ądzom ądze ędzmi ądzach ądze
nm3|niek|niek ńka ńkowi niek ńkiem ńku ńku|ńki ńków ńkom ńki ńkami ńkach ńki
nm2|óg|óg oga ogowi oga/óg ogiem ogu ogu|ogi ogów ogom ogi ogami ogach ogi
vipf|ścić|szczę ścisz ści ścimy ścicie szczą|ść śćmy śćcie|ścił ściła ściło ścili ściły|szczenie|szczony|-|szcząc
nf|ń|ń ni ni ń nią ni ni|ni ni niom ni niami niach ni
vipf|tać|czę czesz cze czemy czecie czą|cz czmy czcie|tał tała tało tali tały
vipf|eść|otę eciesz ecie eciemy eciecie otą|eć ećmy ećcie|ótł otła otło etli otły|ecenie|eciony|-|-|otł
vipf|ć|ję jesz je jemy jecie ją|j jmy jcie|ł ła ło li ły|cie|-|jący|jąc|-|to
nf|eć|eć ci ci eć cią ci ci|cie ci ciom cie ciami ciach cie
vipf|nąć|nę niesz nie niemy niecie ną|ń ńmy ńcie|nął nęła nęło nęli nęły|-|-|nący|nąc
nn|tno|tno tna tnu tno tnem tnie tno|tna cien tnom tna tnami tnach tna
vipf|kać|czę czesz cze czemy czecie czą|cz czmy czcie|kał kała kało kali kały|kanie|kany
vipf|cić|cę cisz ci cimy cicie cą|ć ćmy ćcie|cił ciła ciło cili ciły|cenie|-|-|cąc|-|cono
vpf|eprzeć|eprę eprzesz eprze eprzemy eprzecie eprą|eprzyj eprzyjmy eprzyjcie|parł parła parło parli parły|parcie|party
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
vpf|odzić|odzę odzisz odzi odzimy odzicie odzą|ódź ódźmy ódźcie|odził odziła odziło odzili odziły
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
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|ojony|-|ojąc
vipf|c|gę żesz że żemy żecie gą|ż żmy żcie|gł gła gło gli gły|żenie|żony|gący|gąc
nn|o|o a u o em u o|a ów om a ami ach a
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
vpf|óc|ogę ożesz oże ożemy ożecie ogą|óż óżmy óżcie|ógł ogła ogło ogli ogły|ożenie|-|-|-|ogł
vpf|c|knę czesz knie czemy czecie kną|cz czmy czcie|kł kła kło kli kły
vpf|nąć|nę niesz nie niemy niecie ną|nij nijmy nijcie|ł/nął ła ło nęli/li ły|nięcie
vpf|ąć|mę miesz mie miemy miecie mą|mij mijmy mijcie|ął ęła ęło ęli ęły|-|ęty
vpf|ić|ję isz i imy icie ją|j jmy jcie|ił iła iło ili iły|jenie|jony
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
vipf|iwać|uję ujesz uje ujemy ujecie ują|uj ujmy ujcie|iwał iwała iwało iwali iwały|-|-|-|ując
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
vipf|ć|m sz 0 my cie ją|j jmy jcie|ł ła ło li ły|-|ny
vipf|oić|oję oisz oi oimy oicie oją|ój ójmy ójcie|oił oiła oiło oili oiły|ojenie|-|-|ojąc
vipf|zić|żę zisz zi zimy zicie żą|ź źmy źcie|ził ziła ziło zili ziły|żenie|żony|żący
nm3|ep|ep pu powi ep pem pie pie|py pów pom py pami pach py
`,
words: `
inny 0 other, another, different
osoba 191 person
każdy 413 every, each; everyone
miejsce 67 place; seat; room (space)
cały 48 whole, all; unharmed
strona 5 side; page, website; party (to a deal)
raz 810 time (as in three times), occasion; once
dwa 573 two
wiele 263 many, much
drugi 221 second; the other
koniec 197 end
kilka 634 a few, several
część 9 part, piece; some (of)
znaleźć 440 to find; (się) to turn up, to end up =znajdować
sposób 213 way, manner, method
grupa 5 group
kolej|-ny 0 next, another, successive <kolej ~ADJ:ny
cel 62 goal, purpose; target
temat 8 subject, topic, theme
historia 2 story; history
da|-ny 0 given, the one in question <dać ~PART:ny
własny 152 own, one’s own
trzy 381 three
inform|-acja 2 information, piece of information <informować ~INTL:cja
system 4 system
tyle 263 so much, so many
ile 263 how much, how many
bóg 516 god; God
program 4 programme, schedule; computer program
należeć 135 to belong (to: do); (należy) one should; (się) to be due, to be deserved
sytuacja 2 situation
projekt 8 project, plan, design; draft (of a law)
różny 0 different, various
rząd 30 government; row, line
chwila 80 moment, while
firma 5 firm, company
wynik 13 result, score, outcome <wynikać
śmierć 9 death
partia 2 (political) party; game (of chess); batch
nadzieja 185 hope
więk|-sz|-ość 9 majority, most <większy ~SFX:osc
znajd|-ować 12 to find; (się) to be located <znaleźć =znaleźć ~ASP:ipf #|keep …ing
władz|-a 24 power, authority; the authorities <władać
wiek 13 age; century
działać 86 to work, to function; to act =zadziałać
czuć 218 to feel; to smell; (się) to feel (well, ill) =poczuć
istnieć 407 to exist =zaistnieć
typ 4 type, kind; guy (informal)
rada 34 advice; council, board
praw|-dz|-iwy 40 true, real, genuine <prawda #||(adjective)
brak 13 lack, shortage; there is no
siła 114 strength, force, power
jedyn|-y 0 only, sole <jeden
działa|-nie 3 action, activity; effect (of a medicine) <działać ~NOM:vn
kurwa 661 whore; as a curse: fuck! (vulgar)
prezydent 44 president; mayor (of a large city)
głos 4 voice; vote
fakt 8 fact
wzgląd 292 consideration, regard, respect
moment 8 moment
punkt 8 point, spot; item (on a list)
dziewczyna 5 girl; girlfriend
członek 76 member (of a group)
bada|-nie 3 examination, test; (plural) research <badać ~NOM:vn
stanowić 422 to be, to make up, to constitute
zespół 255 team, group; band; syndrome
walka 22 fight, struggle, battle
poziom 4 level, standard
dotyczyć 254 to concern, to be about, to apply to
wierz|-yć 171 to believe (in: w); to trust <wiara =uwierzyć #|(verb)
środek 19 middle, centre; means, measure; agent
społeczny 0 social, public, community
klasa 5 class, year (at school); classroom
na-|zw|-a 5 name (of a thing or place) <nazwać ~NOM:zero
lista 234 list
teren 4 area, ground, terrain
rodzic 101 parent <rodzić
akcja 2 action, campaign; share (in a company)
artykuł 37 article; item, product
Europa 5 Europe
tworzyć 906 to create, to form =stworzyć
ruch 73 movement, motion; traffic; exercise <ruszać
policja 2 police
szukać 7 to look for, to search =poszukać
kultura 28 culture; good manners
s-|potka|-nie 3 meeting <spotkać ~NOM:vn
plan 4 plan; timetable; map (of a town)
internet 8 internet
europej|-ski 11 European <Europa ~ADJ:ski
moż|-liw|-ość 9 possibility, opportunity, option <możliwy ~SFX:osc #|(adjective)
z-|wiąz|-any 0 connected (with: z); tied <związać ~PART:ny
granica 24 border, limit
serce 67 heart
źródło 113 source; spring (of water)
okres 4 period, time; (menstrual) period
prób|-ować 12 to try, to attempt; to taste <próba =spróbować ~VRB:ować
tekst 88 text; lyrics
minuta 20 minute
rozwój 94 development, growth <rozwijać
potrafić 784 to be able to, to know how to
forma 5 form, shape; mould
podobać 78 (się) to appeal to (podoba mi się: I like it) =spodobać
wersja 2 version
ciało 371 body
centrum 52 centre, town centre
podobny 6 similar (to: do), alike
sąd 30 court (of law); judgement, opinion
o-|chron|-a 5 protection; security (guards) <ochronić ~NOM:zero
na-|zywać 7 to call, name; (się) to be called <nazwać =nazwać ~ASP:ipf
media 323 the media; utilities (gas, water)
autor 29 author
ogół 37 the whole; (w ogóle) at all; (na ogół) usually
liczyć 71 to count; to rely (on: na); (się) to matter =policzyć
internet|-owy 0 internet-, online, web- <internet ~ADJ:owy
szansa 870 chance, opportunity
minister 286 minister (in government)
komentarz 59 comment, commentary
cena 5 price
budyn|-ek 23 building <budować ~NOM:ek
pełny 6 full; complete
twarz 72 face
obecny 0 present, current
tysiąc 908 thousand
postać 781 character, figure; form, shape (w postaci: in the form of)
s-|kończ|-yć 14 to finish, to end; (się) to end, run out <kończyć =kończyć ~ASP:pf
rola 813 role, part; farmland, soil
cztery 381 four
pewny 6 sure, certain; reliable
rosyj|-ski 11 Russian <Rosja ~ADJ:ski
marzec 425 March
walcz|-yć 171 to fight, to struggle <walka #|(verb)
ameryk|-ański 11 American <Ameryka ~ADJ:ski
cieszyć 121 to please; (się) to be glad (about: z) =ucieszyć
wy-|starczyć 82 to be enough, to suffice <starczyć =wystarczać #done
opinia 2 opinion; reputation
materiał 37 material; cloth, fabric
tytuł 37 title
między-|narod|-owy 0 international <narodowy ~ADJ:owy #between|nation
proces 4 process; trial, lawsuit
prosty 107 simple, easy; straight
po-|jawić 183 (się) to appear, to turn up <jawić =pojawiać #done
moż|-liwy 40 possible <móc #|(adjective)
milion 64 million
konto 133 account (at a bank or online)
po-|trzeb|-a 5 need <trzeba #(faded)
wspólny 0 common, shared, joint
rama 5 frame
stopień 271 degree; step, stair; mark, grade
Rosja 2 Russia
suma 5 sum, total, amount
nagrod|-a 105 prize, award, reward <nagrodzić
szczęście 32 happiness; luck
warunek 23 condition
społecz|-eństwo 15 society <społeczny ~SFX:stwo
styl 62 style
oba 714 both
pieniądz 746 money (usually pieniądze), currency
niem|-iec|-ki 11 German <Niemiec ~ADJ:ski
wart|-ość 9 value, worth <wart ~SFX:osc
maj 178 May
kwestia 2 question, issue, matter
studio 865 studio
bliski 511 close, near; (plural) loved ones
dziać 576 (się) to happen, to be going on
jasny 150 bright, light, clear
trwać 18 to last, to go on =potrwać
błąd 292 mistake, error
działal|-n|-ość 9 activity, work; business <działać ~SFX:osc
pozwolić 457 to allow, to let =pozwalać
dziwny 6 strange, odd, weird
sieć 9 network, net, web; chain (of shops)
racja 2 being right (mieć rację), reason; ration
chor|-oba 191 illness, disease <chory #|(noun)
piosen|-ka 1 song <pieśń ~DIM:fn
z-|jednoczyć 14 to unite, to unify; (się) to unite, to join forces <jednoczyć =jednoczyć ~ASP:pf
styczeń 866 January
bez-|piecz|-eństwo 15 safety, security <bezpieczny ~SFX:stwo
poł|-owa 95 half; middle <pół #|(noun)
od-|być 202 to do, to serve (a term); (się) to take place <być =odbywać #(faded)
produk|-cja 2 production, output <produkować ~INTL:cja
obraz 4 picture, painting, image
reszta 20 the rest, remainder; change (money)
święty 117 holy, sacred; saint
sezon 4 season (for sport, tourism, TV)
ofiara 324 victim; sacrifice, offering
region 4 region
świetny 6 great, excellent, brilliant
gmina 5 commune, municipality (a local district)
linia 2 line; (transport) route
klub 4 club
seria 2 series, batch
atak 13 attack; fit (of illness, rage)
numer 26 number; issue (of a magazine)
za-|wier|-ać 7 to contain, to include; to conclude (a deal) <zawrzeć =zawrzeć ~ASP:ipf #shut|close|keep …ing
zależeć 978 to depend (on: od); to matter (to someone)
bud|-owa 95 construction; building site; structure <budować #|(noun)
wydarz|-enie 3 event <wydarzyć ~NOM:vn
komisja 2 commission, committee, board
pozycja 2 position; item (on a list)
prywatny 6 private, personal
Francja 2 France
starać 86 (się) to try; to apply (for: o) =postarać
moc 72 power, strength
świat|-owy 0 world, global, worldwide <świat ~ADJ:owy
szef 58 boss, head, chief
s-|tworzyć 206 to create, to make <tworzyć =tworzyć ~ASP:pf
wiedz|-a 24 knowledge <wiedzieć
zdobyć 202 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) =zdobywać
stosować 12 to use, to apply; (się) to comply (with: do) =zastosować
sukces 4 success
sens 4 sense, meaning, point
krew 418 blood
kontrola 2 check, inspection; control
szpital 137 hospital
za-|chod|-ni 56 western, west <zachód #||(adjective)
złot|-y 63 gold, golden; zloty (the currency) <złoto
jedn|-ost|-ka 1 unit; individual <jedność ~DIM:fn
Jezus 623 Jesus
pań|-stw|-owy 0 state, state-owned, national <państwo ~ADJ:owy
daleki 552 far, distant
średni 56 average, medium, middle; secondary (school)
pięć 259 five
bronić 214 to defend, to protect (from: przed) =obronić
bank 13 bank
o-|bron|-a 5 defence <obronić ~NOM:zero
doświadcz|-enie 3 experience; experiment <doświadczyć ~NOM:vn
korzyst|-ać 86 to use, make use of, benefit from (z) <korzyść =skorzystać #|(verb)
efekt 8 effect, result
połu|dni|-owy 0 southern, south; midday <południe ~ADJ:owy
fajny 6 nice, great, cool
próba 5 attempt, try; test, trial; rehearsal
pozwalać 86 to allow, to let <pozwolić =pozwolić
wykonać 33 to carry out, to perform, to make =wykonywać
jedz|-enie 3 food; eating <jeść ~NOM:vn
kontakt 8 contact; electric socket (informal)
sil|-ny 6 strong, powerful <siła ~ADJ:ny
z-|gadzać 86 (się) to agree; to match, to be right <zgodzić =zgodzić ~ASP:ipf
dzisiej|-szy 138 today’s, present-day <dzisiaj #|of …
wspaniały 128 wonderful, magnificent, splendid
ogrom|-ny 6 huge, enormous <ogrom ~ADJ:ny
obszar 26 area, territory
koszt 352 cost, expense
dokument 8 document; documentary
za-|chowa|-nie 3 behaviour <zachować ~NOM:vn #for keeps|keep
brzmieć 521 to sound; to read, to go (of a text) =zabrzmieć
francu|-ski 11 French <Francuz ~ADJ:ski
ws-|chod|-ni 56 eastern, east <wschód #||(adjective)
serial 55 TV series
po-|z-|o-|sta|-ły 48 remaining, other, the rest of <pozostać #||||…-ed
światło 890 light
let|-ni 56 summer; lukewarm <lato #|(adjective)
do-|wiedzieć 568 (się) to find out, to learn <wiedzieć =dowiadywać #as far as
teza 5 thesis, claim, argument
wy-|bor|-czy 21 electoral, election <wybory #||(adjective)
na-|zw|-isko 61 surname, last name <nazwa #||(noun)
armia 2 army
żołnierz 35 soldier
konkurs 4 contest, competition
święt|-o 892 holiday, feast day, celebration <święty
po-|trzeb|-ny 6 needed, necessary <potrzeba ~ADJ:ny
dupa 5 arse, ass (vulgar)
stacja 2 station
facet 44 guy, bloke
treść 9 content, contents
okol|-ica 24 area, neighbourhood, surroundings <około #around|thing
link 13 link (on the web)
wrażenie 3 impression, sensation
stos|-unek 23 attitude, relation; ratio; intercourse <stosować ~NOM:ek #relate
para 28 pair, couple; steam
scena 5 stage; scene
dawny 6 former, old, of long ago
witać 7 to welcome, to greet; (się) to say hello (to: z) =powitać
prezes 53 chairman, president (of a company)
pora 200 time (of day); (pora roku) season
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
obywatel 116 citizen
u-|czu|-cie 32 feeling, emotion <czuć ~NOM:vn #done
s-|tracić 70 to lose; to waste <tracić =tracić ~ASP:pf
wy-|korzyst|-ywać 68 to use, to make use of; to exploit <wykorzystać =wykorzystać ~ASP:ipf
kolej 644 turn (in a queue or game); railway
bohater 126 hero; main character
lato 664 summer
drużyna 5 team; (scout) troop
produkt 8 product <produkować
praw|-ny 0 legal, of the law <prawo ~ADJ:ny #law
wz-|rost 88 height (of a person); growth, increase <wzrosnąć ~NOM:zero
kategoria 2 category
kolor 26 colour
parę 740 a couple, a few
pewn|-ość 9 certainty, confidence <pewny ~SFX:osc
metoda 34 method
po-|jawiać 18 (się) to appear, to turn up <pojawić =pojawić ~ASP:ipf
sędz|-ia 834 judge; referee <sądzić #judge|one who
chłop|-ak 367 boy, lad; boyfriend <chłop #|young …
u-|ży|-cie 32 use <użyć ~NOM:vn #(faded)|use
polecać 7 to recommend; to instruct, to order <polecić =polecić
urząd 292 (government) office, authority; post
po-|przed|-ni 56 previous, former <przed #(faded)||(adjective)
zastanawiać 86 to puzzle; (się) to wonder, to think over <zastanowić =zastanowić
pole 770 field; area
drzewo 15 tree; wood
serwis 4 (repair) service; website; news bulletin
rzeczyw|-ist|-ość 9 reality <rzeczywisty ~SFX:osc #|(adjective)
unia 2 union
trafić 41 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) =trafiać
gwiazda 404 star
brak|-ować 188 to be missing, to be lacking <brak =zabraknąć ~VRB:ować
krok 13 step, pace
energia 2 energy, power
premier 29 prime minister
kara 28 punishment, penalty, fine
płyta 20 record, disc, album; slab, panel
Ukraina 5 Ukraine
wywiad 30 interview; intelligence (service)
portal 55 website, web portal
broń 120 weapon, arms
dyrektor 29 director, manager; head (of a school)
trakt 8 (w trakcie) during; route, highway
u-|zyskać 33 to obtain, to get, to gain <zyskać =uzyskiwać #managing it
norm|-alny 6 normal; full-price (ticket) <norma ~INTL:alny
relacja 2 relationship; account, report
gospodar|-czy 21 economic <gospodarka #manager|(adjective)
ws-|par|-cie 32 support <wesprzeć ~NOM:vn #up
ból 361 pain, ache <boleć
sta|-ły 48 constant, permanent, regular; solid <stać #|…-ed
odpowied|-ni 289 suitable, appropriate, right <odpowiadać #|(adjective)
służ|-yć 171 to serve; to be used (for: do) <sługa =posłużyć #|(verb)
wojsko 61 army, the military
wojsk|-owy 0 military, army- <wojsko ~ADJ:owy
uczestnik 17 participant
profil 55 profile
dzien|-nik|-arz 35 journalist <dziennik ~SFX:arz
po-|dróż 72 journey, trip, travel <droga #along
za-|praszać 7 to invite <zaprosić =zaprosić ~ASP:ipf
impreza 5 party; event
opozycja 2 opposition
model 55 model
s-|powod|-ować 10 to cause, to bring about <powodować =powodować ~ASP:pf #|cause
po-|rząd|-ek 23 order, tidiness <rząd #along|row|thing
na-|uk|-owy 0 scientific, academic <nauka ~ADJ:owy
funkcja 2 function; post, role
sądz|-ić 136 to think; to judge, to try (in court) <sąd #judgement|(verb)
wiara 324 faith, belief
baza 5 base, basis
ciężki 160 heavy; hard; serious (of an illness)
za-|kończ|-yć 14 to finish, to end, to complete <kończyć =kończyć #done
los 4 fate, lot; lottery ticket
kampania 2 campaign
ściana 5 wall
Ameryka 22 America
przyczyna 5 cause, reason
dziej|-e 226 history, the past <dziać
na-|zwać 130 to call, name <zwać =nazywać #onto
po-|wietrz|-e 92 air <wiatr #(faded)
klient 44 customer, client
kandydat 44 candidate, applicant
kasa 5 till, checkout, ticket office; money
technologia 2 technology
gospodar|-ka 1 economy; management <gospodarz #manager|(activity)
wykon|-ywać 68 to carry out, to perform, to do <wykonać =wykonać ~ASP:ipf
u-|sług|-a 49 service <służyć ~NOM:zero #done|serve
zakres 4 range, scope, extent
reklama 5 advertisement, advert; advertising
teoria 2 theory
auto 133 car
trasa 5 route; tour (of a band)
wewnętrz|-ny 0 internal, inner <wewnątrz ~ADJ:ny
po-|wierzch|-nia 31 surface; area <wierzch #along||(noun)
telewizja 2 television, TV
wynikać 78 to result, to follow (from: z) <wyniknąć =wyniknąć
pół|noc|-ny 0 northern, north <północ ~ADJ:ny
do-|da|-tk|-owy 0 additional, extra <dodatek ~ADJ:owy
skutek 23 result, effect, consequence
wina 5 fault, guilt, blame
rosnąć 814 to grow, to rise, to increase =urosnąć
traktować 12 to treat =potraktować
charakter 26 character, personality; nature
tłumacz|-enie 3 translation; explanation <tłumaczyć ~NOM:vn
pasować 12 to fit, to suit, to match
test 88 test
Maja 681 a woman’s name
słaby 40 weak, poor
po-|czu|-cie 32 feeling, sense (of) <poczuć ~NOM:vn
z-|organizować 10 to organise, to arrange; (się) to get organised <organizować =organizować ~ASP:pf
zwać 1016 to call, to name
opieka 22 care; custody, guardianship
z-|ginąć 146 to die, to be killed; to go missing <ginąć =ginąć ~ASP:pf
o-|cen|-a 5 mark, grade; assessment <ocenić ~NOM:zero
za-|baw|-a 5 play, fun, game; party <zabawić ~NOM:zero
mistrz 97 master, champion
obóz 201 camp
kanał 37 channel, canal; sewer
polegać 18 to rely (on: na); to consist (in: na)
przekonać 33 to convince, to persuade; (się) to find out =przekonywać
interes 4 business, deal; interest
strefa 5 zone, area
za-|wod|-owy 0 professional, vocational, occupational <zawód ~ADJ:owy
z-|god|-a 105 agreement, consent; harmony <zgodzić ~NOM:zero
organizować 12 to organise, to arrange; (się) to get organised =zorganizować
Londyn 4 London
komputer 51 computer
piłka 1 ball; (piłka nożna) football
medycz|-ny 0 medical <medycyna
po-|z-|o-|sta|-ć 344 to remain, to stay, to be left <zostać =pozostawać #behind
chuj 249 dick (vulgar)
robot 215 robot; (kitchen) food processor
kod 30 code
nieco 704 a little, somewhat, slightly <co
przestrzeń 120 space, expanse
osob|-isty 107 personal, private <osoba #|of …
z-|niszczyć 14 to destroy, to ruin; (się) to get damaged, to wear out <niszczyć =niszczyć ~ASP:pf
gówno 245 shit, crap (vulgar)
religia 2 religion
có|-ż 540 well, oh well; what (emphatic) <co #what
dolar 142 dollar
narzędzie 67 tool, instrument
za-|kup 4 purchase; shopping (in the plural) <zakupić ~NOM:zero
za-|groż|-enie 3 threat, danger <zagrozić ~NOM:vn
s-|prób|-ować 242 to try; to taste <próbować =próbować ~ASP:pf
rządz|-ić 136 to govern, to rule, to be in charge <rząd #|(verb)
konstytucja 2 constitution
fan 53 fan, admirer
papież 35 pope
pełn|-ić 744 to perform (a duty), to hold (an office) <pełny ~VRB:ić
obiekt 8 object; building, facility
szkol|-ny 0 school- (as in school year) <szkoła ~ADJ:ny
chronić 214 to protect (from: przed); (się) to protect oneself, to take shelter (from: przed) =ochronić
o-|siągnąć 90 to achieve, to reach, to attain <sięgnąć =osiągać #done
żart 8 joke
u-|lubi|-ony 388 favourite <lubić ~PART:ny #done
tłumacz|-yć 71 to explain; to translate; (się) to explain oneself, to make excuses <tłumacz =wytłumaczyć #|(verb)
wy-|korzyst|-ać 33 to use, to make use of; to exploit <korzystać =wykorzystywać #to the end
s-|towarzysz|-enie 3 association, society <stowarzyszyć ~NOM:vn
Chiny 84 China
mapa 5 map
po-|par|-cie 32 support, backing <poprzeć ~NOM:vn
obcy 21 foreign, strange; a stranger
dzieło 394 work (of art), creation
mózg 13 brain
instytucja 2 institution
platforma 5 platform
hasło 258 password; slogan; dictionary entry
metr 51 metre
rzeka 22 river
o-|puścić 79 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <puścić =opuszczać #away
produc|-ent 44 producer, manufacturer <produkować #|one who
ksiądz 655 (Catholic) priest
s-|twierdzić 50 to state; to find, to establish <twierdzić =stwierdzać #done
bawić 505 to amuse; (się) to play, to have fun =pobawić
głos|-owa|-nie 3 vote, voting <głosować ~NOM:vn
powod|-ować 12 to cause, to bring about <powód =spowodować ~VRB:ować #cause
raport 8 report
o-|środek 19 centre (a place, an institution); resort <środek
szczyt 8 peak, summit, top; rush hour
sala 80 hall, large room; (hospital) ward
po-|z-|o-|stawać 345 to remain, to stay <pozostać =pozostać ~ASP:ipf
dokonać 33 to carry out, to make; to accomplish; (się) to take place, to come about =dokonywać
dotrzeć 567 to reach, to get (to: do) =docierać
skala 80 scale, extent
licz|-ny 6 numerous <liczyć ~ADJ:ny
duch 222 spirit, ghost
Wrocław 275 Wrocław (a city in south-west Poland)
republika 22 republic
kierować 12 to direct, to send; to manage; to drive; (się) to be guided (by: INS); to head (for: do, na) =skierować
tradycja 2 tradition
blog 513 blog
opcja 2 option
dół 255 bottom; hole; (na dole) downstairs
lud|-n|-ość 9 population <ludny ~SFX:osc
lewy 0 left; fake, dodgy (informal)
sześć 259 six
festiwal 55 festival
konferencja 2 conference
Poznań 115 Poznań (city)
taca 24 tray
wyrok 13 sentence, verdict, judgement
czyn|-ić 214 to do, to make (formal) <czyn =uczynić #|(verb)
katoli|-cki 11 Catholic <katolik ~ADJ:ski
palec 231 finger; toe
minister|-stwo 15 ministry <minister ~SFX:stwo
od-|bywać 7 to do, to serve (a term); (się) to take place <odbyć =odbyć ~ASP:ipf
widz|-enie 3 sight, vision (do widzenia: goodbye) <widzieć ~NOM:vn
niebo 15 sky, heaven
po-|święc|-ić 70 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <święcić =poświęcać
Paweł 743 a first name
album 4 album
w-|czes|-ny 150 early <czas ~ADJ:ny #in
marka 1 brand, make; mark (old currency)
sprawiedliw|-ość 9 justice, fairness <sprawiedliwy ~SFX:osc
spokój 94 peace, calm, quiet
mistrz|-ostwo 15 championship; mastery <mistrz ~SFX:stwo
ogól|-ny 6 general, overall <ogół ~ADJ:ny
techn|-iczny 0 technical <technika ~INTL:yczny
o-|publikować 10 to publish <publikować =publikować ~ASP:pf
martwić 261 to worry; (się) to be worried =zmartwić
po-|pierać 7 to support, to back <poprzeć =poprzeć ~ASP:ipf
kurs 4 course; exchange rate
za-|interesować 10 to interest; (się) to become interested <interesować =interesować #done
nie-|wielki 11 small, slight <wielki ~ADJ:neg
po-|równa|-nie 3 comparison <porównać ~NOM:vn
konkret|-ny 6 specific, definite, concrete <konkret ~ADJ:ny
lot 8 flight <lecieć
o-|głos|-ić 98 to announce, to declare <głosić =ogłaszać #all around
o-|przeć 156 to lean, to base (on: na); (się) to lean (on, against); to resist <przeć =opierać #against
spółka 1 company, partnership
wieczór 931 evening
z-|decydować 10 to decide; (się) to make up one’s mind <decydować =decydować ~ASP:pf
usta 244 mouth, lips
demokracja 2 democracy
ogień 271 fire; a light (for a cigarette)
masa 5 mass; lots, loads (of)
nienawidzić 136 to hate =znienawidzić
obserwować 12 to watch, observe; to follow (online) =zaobserwować
szeroki 878 wide, broad
Andrzej 101 a first name
za-|kończ|-enie 3 ending, conclusion <zakończyć ~NOM:vn
skóra 28 skin; leather, hide
od-|po-|wiedz|-ialn|-ość 9 responsibility, liability <odpowiedzialny ~SFX:osc
niewiele 263 not much, not many, little <wiele
u-|mieścić 79 to place, to put <mieścić =umieszczać #settled|place
liga 49 league
sport|-owy 0 sports, sporting; casual, sporty <sport ~ADJ:owy
głos|-ować 12 to vote (for: na) <głos =zagłosować ~VRB:ować
plac 62 square (in a town); yard, site
marz|-enie 3 dream, wish <marzyć ~NOM:vn
termin 4 deadline, date, appointment; term (word)
zemrzeć 997 to die, to pass away
u-|wierz|-yć 274 to believe, to come to believe <wierzyć =wierzyć ~ASP:pf
palić 192 to smoke; to burn; (się) to burn, be on fire; to be on (a light) =zapalić
z-|więk|-sz|-yć 14 to increase <większy =zwiększać ~VRB:ić #make
za-|chować 33 to keep, to preserve; (się) to behave <chować =zachowywać #for keeps|keep
hotel 55 hotel
Hiszpania 2 Spain
tło 113 background
zwycię|-stwo 15 victory, win <zwyciężyć ~SFX:stwo
wizyta 20 visit; appointment
siedem 836 seven
policj|-ant 44 policeman, police officer <policja #|one who
o-|czek|-iwać 109 to expect, to await <czekać ~ASP:ipf #(faded)
seks 4 sex (sexual activity)
miara 324 measure, measurement; extent
boleć 515 to hurt, to ache =zaboleć
Żyd 478 Jew (a member of the Jewish people)
fragment 8 part, fragment; excerpt
cał|-ość 9 the whole, entirety <cały ~SFX:osc
rozwijać 7 to develop; to unroll, to unfold; (się) to develop, to grow <rozwinąć =rozwinąć
marsz 62 march
euro 36 euro
weekend 30 weekend
wróg 946 enemy, foe
gaz 4 gas; accelerator (in a car)
Afryka 22 Africa
pacjent 44 patient
istot|-ny 6 essential, significant, relevant <istota ~ADJ:ny
dziedzina 5 field, area (of knowledge)
strach 73 fear, fright
pozytywny 6 positive
u-|wielbiać 236 to adore, to love <wielbić #(faded)
niesamowity 63 incredible, amazing; uncanny
moc|-ny 6 strong, powerful <moc ~ADJ:ny
hala 80 large hall, sports hall; mountain pasture
śmiesz|-ny 6 funny, ridiculous <śmiech ~ADJ:ny
parlament 8 parliament
skarb 4 treasure; (state) treasury
sejm 4 the Sejm (lower house of parliament)
transport 8 transport; shipment
stolica 24 capital (city)
lider 29 leader
statek 23 ship
typ|-owy 40 typical <typ ~ADJ:owy
kawał|-ek 19 piece, bit; track (a song) <kawał ~DIM:m
ryzyko 61 risk
maszyna 5 machine
komunik|-acja 2 communication; public transport <komunikować ~INTL:cja
strasz|-ny 6 terrible, awful; scary <strach ~ADJ:ny
gatunek 23 species; genre; kind, sort
emocja 2 emotion; excitement (in the plural)
przedsiębior|-stwo 15 company, business, enterprise <przedsiębiorca ~SFX:stwo
funkcjon|-ować 46 to function, to work <funkcja ~VRB:ować
tweet 483 tweet
centr|-alny 0 central <centrum ~INTL:alny
handl|-owy 0 commercial, trade-, shopping- <handel ~ADJ:owy
s-|trat|-a 20 loss; waste (of time) <stracić ~NOM:zero
za-|łoż|-enie 3 assumption; foundation <założyć ~NOM:vn
od-|po-|wiedz|-ialny 6 responsible (for: za) <odpowiedzieć ~ADJ:alny
widok 13 view, sight <widzieć
profesor 126 professor; secondary-school teacher
kariera 28 career
idea 2 idea, concept
protest 88 protest
współ-|czes|-ny 150 contemporary, modern, present-day <czas ~ADJ:ny #together
powtarzać 7 to repeat; to revise (for a test); (się) to happen again; to repeat oneself <powtórzyć =powtórzyć
właściwy 40 right, proper, appropriate
nie-|podleg|-ł|-ość 9 independence (of a country) <niepodległy ~SFX:osc
natura 28 nature
sprzęt 8 equipment, gear
miejsc|-ow|-ość 9 town, village, place <miejscowy ~SFX:osc
adres 4 address
symbol 55 symbol
lecz|-enie 3 treatment <leczyć ~NOM:vn
s-|potykać 7 to meet, to come across; (się) to meet up <spotkać =spotkać ~ASP:ipf
analiza 5 analysis
u-|tworzyć 206 to form, to create, to set up <tworzyć =tworzyć #into shape
sil|-nik 16 engine, motor <siła ~SFX:nik
istn|-ienie 3 existence <istnieć ~NOM:vn
bilet 8 ticket
flaga 49 flag
misja 2 mission
w-|ręcz|-yć 14 to hand over, to present <ręka =wręczać #in||(verb)
premiera 28 premiere, first night; launch, release
własn|-ość 9 property, ownership <własny ~SFX:osc
now|-o-|czes|-ny 150 modern <nowy ~CMP:compound #new||time
partner 29 partner
patrzyć 171 to look (at: na) =popatrzyć
reforma 5 reform
dobr|-o 559 good, goodness; (plural) goods <dobry
warszaw|-ski 11 of Warsaw, Warsaw- <Warszawa ~ADJ:ski
forum 52 forum
prezent 8 present, gift
dziewczyn|-ka 1 little girl <dziewczyna ~DIM:fn
Jork 13 York (Nowy Jork: New York)
publik|-acja 2 publication <publikować ~INTL:cja
umierać 18 to die <umrzeć =umrzeć
wy-|ją|-t|-k|-owy 0 exceptional, unique, special <wyjątek ~ADJ:owy
o-|granicz|-enie 3 restriction, limit <ograniczyć ~NOM:vn
tracić 230 to lose; to waste =stracić
koszt|-ować 46 to cost; to taste, try <koszt ~VRB:ować
spojrzeć 855 to look, to glance (at: na) =spoglądać
kwiat 419 flower
prze-|rw|-a 5 break, pause, interval; gap <przerwać ~NOM:zero
biznes 4 business
za-|interesowa|-nie 3 interest <zainteresować ~NOM:vn
igrz|-ysk|-a 244 games (as in the Olympic Games) <igrać #play|(noun)
agenc|-ja 2 agency <agent #|(noun)
zbrodnia 31 serious crime, atrocity
powiat 419 county, district
etap 4 stage, phase
rak 60 cancer; crayfish
świadek 76 witness
struktura 28 structure
papier 26 paper
ślub 4 wedding, marriage; vow
za-|rząd 30 board, management <zarządzać ~NOM:zero
szczegół 37 detail
biblioteka 22 library; bookcase
indywidualny 0 individual
dług|-ość 9 length <długi ~SFX:osc
kamień 115 stone, rock
obecn|-ość 9 presence, attendance <obecny ~SFX:osc
pas 64 belt; lane, strip; waist
klimat 8 climate; atmosphere, mood
tył 37 back, rear
o-|granicz|-yć 14 to limit, to restrict, to reduce <granica =ograniczać #around||(verb)
życzyć 171 to wish (someone something)
o-|siągnię|-cie 32 achievement <osiągnąć ~NOM:vn
standard 30 standard, norm
nie-|zależ|-ny 0 independent <zależny ~ADJ:neg
dusza 24 soul
cecha 134 feature, trait, characteristic
u-|rządz|-enie 3 device, appliance <urządzić ~NOM:vn #into shape|order
po-|twierdzić 50 to confirm <twierdzić =potwierdzać #done
administr|-acja 2 administration, management <administrować ~INTL:cja
sekunda 34 second (of time)
dum|-ny 6 proud (of: z) <duma ~ADJ:ny
gimnazjum 52 lower secondary school (until 2019)
proponować 12 to suggest, to propose, to offer =zaproponować
konflikt 8 conflict
ryba 5 fish
fundusz 85 fund, funds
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
liceum 52 secondary school (age 15 to 19)
twór|-ca 43 creator, author, maker <tworzyć ~SFX:agent
pro-|wadz|-enie 3 running, managing; driving; the lead <prowadzić ~NOM:vn
inwest|-ycja 2 investment; building project <inwestować ~INTL:cja
za-|chow|-ywać 68 to keep, to preserve; (się) to behave <zachować =zachować ~ASP:ipf #for keeps|keep
mięso 15 meat
całk|-owity 63 complete, total <cały #|(adjective)
komitet 8 committee
konsekwencja 2 consequence; consistency
kolej|-ka 1 queue; round (of games); small railway <kolej ~DIM:fn
edyc|-ja 2 edition, round (of an event); editing <edytować #|(noun)
stopa 862 foot; rate (of interest, unemployment)
instytut 8 institute
s-|pędzić 50 to spend (time) <pędzić =spędzać #(faded)
radz|-ić 465 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <rada =poradzić #|(verb)
uczestnicz|-yć 121 to take part, to participate (in: w) <uczestnik #|(verb)
minąć 139 to pass, go by, be over; (się) to pass each other, to just miss each other =mijać
doktor 29 doctor (medical or PhD)
wiosna 473 spring (the season)
świadom|-ość 9 awareness, consciousness <świadomy ~SFX:osc
Włoch|-y 941 Italy <Włoch
pokolenie 3 generation
katastrofa 5 disaster, catastrophe, crash
płeć 754 sex, gender
wątp|-liw|-ość 9 doubt <wątpliwy ~SFX:osc
uchodź|-ca 43 refugee <uchodzić ~SFX:agent
reprezentować 12 to represent
cholera 28 damn!; cholera
fala 80 wave
chęć 9 wish, desire, willingness <chcieć
ramię 277 shoulder, arm
społeczn|-ość 9 community <społeczny ~SFX:osc
zdarzać 104 (się) to happen, to occur <zdarzyć =zdarzyć
darm|-owy 0 free, free of charge <darmo ~ADJ:owy
Japonia 2 Japan
sesja 2 session; exam period; photo shoot
zamiar 26 intention, plan <zamierzać
umiejęt|-n|-ość 9 skill, ability <umiejętny ~SFX:osc
za-|mach 73 attack, assassination attempt; coup <zamachnąć ~NOM:zero
przeciw|-nik 17 opponent, enemy <przeciwny ~SFX:nik
promować 12 to promote =wypromować
prowincja 2 province; the provinces
organ 4 organ (of the body); authority, body
jebać 619 to fuck (vulgar); (jebać to!) fuck it!
czoło 550 forehead; front, head (of a line)
kryzys 4 crisis
z-|godzić 1003 (się) to agree (to: na; with: z) <godzić =zgadzać #together
gruby 40 thick, fat
następ|-ujący 21 following <następować ~PART:acy
inicjatywa 5 initiative
perspektywa 5 prospect, outlook; perspective
kość 416 bone; (plural) dice
oczywisty 107 obvious, evident
film|-ik 13 short video, clip <film ~DIM:m
lud 30 people, folk
pierdolić 312 to fuck (vulgar); to talk crap (vulgar); (pierdolę to) I don’t give a fuck
wykona|-nie 3 performance, execution <wykonać ~NOM:vn
krzyczeć 654 to shout, scream =krzyknąć
s-|tworz|-enie 3 creature; creation <stworzyć ~NOM:vn
ekspert 44 expert
słodki 160 sweet; cute
odnaleźć 440 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet =odnajdywać
z-|musić 98 to force, to make (someone do something); (się) to force oneself (to: do) <musieć =zmuszać #make
z-|głos|-ić 98 to report, to submit; (się) to come forward <głosić =zgłaszać #done
prze-|moc 72 violence, force <moc #over
prezentować 12 to present, to show; (się) to look (good, smart) =zaprezentować
po-|bliż|-e 92 vicinity; (w pobliżu) nearby <bliski #by
Adam 58 a first name
dbać 86 to take care (of: o), to care (about: o) =zadbać
wy-|miar 26 dimension, size, measurement <wymierzyć ~NOM:zero
hiszpań|-ski 11 Spanish <Hiszpania ~ADJ:ski
handel 613 trade, commerce
kontekst 88 context
zero 216 zero, nil
rejon 4 area, district, region
cierpieć 535 to suffer (from: na); (nie cierpieć) to hate
zamek 338 castle (zamku); lock; zip (zamka) <zamknąć
z-|jaw|-isko 61 phenomenon <zjawić #||(noun)
u-|twór 74 work, piece (of music or writing) <utworzyć ~NOM:zero
o-|kreślać 7 to define, to describe, to determine <określić =określić ~ASP:ipf
alkohol 55 alcohol
region|-alny 0 regional <region ~INTL:alny
oferta 20 offer; range (of goods, services)
idiota 100 idiot
ruszyć 14 to set off, to start; to move, to touch; (się) to move, to stir =ruszać
o-|kreśl|-ony 45 specific, certain, definite <określić ~PART:ny
za-|sług|-iwać 983 to deserve (something: na) <zasłużyć =zasłużyć ~ASP:ipf
z-|niknąć 1013 to disappear, to vanish <niknąć =znikać
start 8 start; take-off, launch
osiem 732 eight
dach 73 roof
zamierzać 327 to intend, to be going to
spodziewać 7 (się) to expect
film|-owy 0 film-, cinematic <film ~ADJ:owy
szkol|-enie 3 training (course) <szkolić ~NOM:vn
śmiać 886 (się) to laugh (at: z) =zaśmiać
ucho 910 ear; handle (of a cup)
ofer|-ować 12 to offer <oferta =zaoferować ~VRB:ować
równy 6 equal; even, level, flat
pokonać 33 to defeat, to beat, to overcome =pokonywać
wzór 74 pattern, design; model; formula
niszczyć 71 to destroy, damage, ruin; (się) to get damaged, to wear out =zniszczyć
budżet 8 budget
demokrat|-yczny 6 democratic <demokracja ~INTL:yczny
status 4 status
statystyka 22 statistics
kłam|-stwo 15 lie, falsehood <kłamać ~SFX:stwo
odwiedzić 50 to visit =odwiedzać
u-|ciec 911 to run away, to escape <ciec =uciekać #away
teatr 26 theatre
aktor 29 actor
prędk|-ość 9 speed, velocity <prędki ~SFX:osc
prze-|szkadz|-ać 86 to disturb, to bother, to get in the way <przeszkodzić =przeszkodzić ~ASP:ipf #||keep …ing
sto 861 a hundred
Paula 2 a woman’s name
nienawiść 9 hatred, hate <nienawidzić
temperatura 28 temperature; fever
art|-yst|-yczny 0 artistic <artysta ~INTL:yczny
zadowol|-ony 45 pleased, satisfied (with: z) <zadowolić ~PART:ny
o-|cen|-iać 7 to assess, judge; to grade <ocenić =ocenić ~ASP:ipf #||keep …ing
bok 13 side
rośl|-ina 5 plant <rosnąć #|(noun)
wy-|obraz|-ić 118 to imagine (with: sobie) <obraz =wyobrażać #out||(verb)
dzien|-nik 16 daily paper; diary; (school) register <dzień ~SFX:nik
Izrael 137 Israel
procent 792 per cent, percentage; interest
wspóln|-ota 20 community, commonwealth <wspólny
za-|wrzeć 156 to conclude (a deal); to include =zawierać #shut|close
wło|-ski 11 Italian <Włoch ~ADJ:ski
medal 55 medal
o-|kreśl|-enie 3 term, expression <określić ~NOM:vn
czyn|-nik 16 factor; (chemical) agent <czynny ~SFX:nik
ochota 20 wish, desire; (mieć ochotę) to feel like
generalny 0 general, chief; complete, thorough
pragnąć 429 to desire, to wish, to long for
planeta 20 planet
brytyj|-ski 11 British <Brytania ~ADJ:ski
miejsc|-owy 0 local <miejsce ~ADJ:owy
wojen|-ny 0 war-, wartime <wojna ~ADJ:ny
ukraiń|-ski 11 Ukrainian <Ukraina ~ADJ:ski
lekki 665 light (not heavy), slight, mild
cykl 545 cycle; series
pozbawić 41 to deprive (of something) =pozbawiać
po-|szczegól|-ny 0 individual, particular <szczególny #one by one
strzelać 86 to shoot, to fire <strzelić =strzelić
kształt 8 shape, form
dziwić 580 to surprise; (się) to be surprised =zdziwić
spory 164 sizeable, considerable, fairly big
literatura 28 literature
decydować 129 to decide; (się) to make up one’s mind =zdecydować
egzamin 4 exam, examination
co|dzien|-ny 0 daily, everyday <dzień ~ADJ:ny #every|day
za-|rządza|-nie 3 management <zarządzać ~NOM:vn
znacz|-ny 6 considerable, substantial <znak ~ADJ:ny
jajo 260 egg; testicle (informal)
cud|-owny 6 wonderful, marvellous; miraculous <cud ~ADJ:ny
nos 64 nose
gej 101 gay man
s-|kierować 10 to direct, to refer, to send; (się) to head (for: do, na) <kierować =kierować ~ASP:pf
po-|radz|-ić 386 to advise; (sobie) to cope, to manage; (się) to ask (somebody: GEN) for advice <radzić =radzić ~ASP:pf
ślad 30 trace, track, footprint
Brytania 2 Britain (Wielka Brytania: Great Britain)
myśl|-enie 3 thinking <myśleć ~NOM:vn
krzyż 59 cross; lower back
ostry 295 sharp; hot, spicy; severe, acute
imigr|-ant 44 immigrant <imigrować #|one who
po-|siada|-nie 3 possession <posiadać ~NOM:vn
rezultat 8 result, outcome
po-|ruszać 7 to move; to raise (a subject); (się) to move, to move about <poruszyć =poruszyć ~ASP:ipf #done|move
Paryż 178 Paris
kontrol|-ować 12 to check, to control; (się) to control oneself <kontrola =skontrolować ~VRB:ować
bez-|po-|średni 289 direct, immediate; straightforward <pośredni ~ADJ:neg
przewodniczący 459 chairman, chairperson
rewolucja 2 revolution
dłoń 558 hand, palm
kwota 20 amount, sum (of money); quota
przy-|gotowa|-nie 3 preparation <przygotować ~NOM:vn
wstyd 30 shame, embarrassment
złoto 133 gold
wy-|jaśn|-ić 39 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <jasny =wyjaśniać ~VRB:ić #make
przedsiębiorca 43 entrepreneur, business owner
gorący 601 hot; ardent, heartfelt
sugerować 12 to suggest, to imply =zasugerować
plecy 75 back (of the body)
szczegól|-ny 6 special, particular <szczegół ~ADJ:ny
obywatel|-ski 11 civic, civil, citizen’s <obywatel ~ADJ:ski
rocz|-n|-ica 24 anniversary <roczny #||thing
Jacek 76 a man’s name
kar|-ny 0 penal, criminal; penalty- (in football) <kara ~ADJ:ny
po-|stanowić 181 to decide, to resolve <stanowić =postanawiać #done|decide
ciemny 6 dark; (informal) dim, ignorant
tajemn|-ica 24 secret, mystery <tajemny #|thing
głęboki 593 deep, profound
dział|-acz 35 activist; (party, sports) official <działać ~SFX:agent
za-|sięg 13 range, reach, coverage; (phone) signal <sięgać ~NOM:zero #to a place
dźwięk 13 sound
udo 283 thigh
u-|ciekać 86 to run away, to escape, to flee <uciec =uciec ~ASP:ipf
szereg 13 row, series; a number (of)
wielk|-ość 9 size, magnitude; greatness <wielki ~SFX:osc
humor 26 mood; humour (poczucie humoru: sense of humour)
norma 5 norm, standard
port 8 port, harbour
przekona|-nie 3 conviction, belief <przekonać ~NOM:vn
fotografia 2 photograph, photography
dziesięć 259 ten
korzyść 9 benefit, advantage
po-|zdraw|-iać 91 to greet, to send regards to <pozdrowić =pozdrowić ~ASP:ipf #||keep …ing
Moskwa 5 Moscow
mur 26 wall (of brick or stone)
news 246 news item, piece of news
trybunał 37 tribunal, court
szanować 12 to respect; to look after (things) =uszanować
solidarn|-ość 9 solidarity; (Solidarność) the trade union <solidarny ~SFX:osc
pusty 107 empty, hollow
zewnętrz|-ny 0 external, outer, outside <zewnątrz ~ADJ:ny
turniej 62 tournament
ząb 989 tooth
ekipa 5 team, crew
wy-|wołać 33 to cause, to trigger; to call out <wołać =wywoływać #out
wy-|buch 73 explosion, outbreak, eruption <wybuchnąć ~NOM:zero
taniec 197 dance, dancing
populacja 2 population
za-|pewn|-iać 7 to assure; to provide, to ensure <zapewnić =zapewnić ~ASP:ipf #||keep …ing
win|-ny 0 guilty, to blame; owing (money) <wina ~ADJ:ny
most 88 bridge
ekran 4 screen
przód 803 front
zdarz|-enie 3 incident, occurrence <zdarzyć ~NOM:vn
jezioro 216 lake
wy-|zwa|-nie 3 challenge <wyzwać ~NOM:vn
lot|-nicz|-y 21 air, flight, aviation <lotnik
akta 244 files, records
Ela 396 a woman’s name <Elżbieta
prze-|trwać 99 to survive, to last, to endure <trwać #through
olimpij|-ski 11 Olympic <olimpiada ~ADJ:ski
deszcz 85 rain
set|-ka 1 hundred, group of a hundred <sto #|thing
z-|gromadz|-enie 3 assembly, gathering <zgromadzić ~NOM:vn
o-|po-|wieść 9 story, tale <opowiedzieć
sygnał 37 signal; tone (on the phone)
prąd 30 electricity, current; trend
Michał 167 a first name
Azja 2 Asia
po-|byt 8 stay, visit <pobyć ~NOM:zero
dno 384 bottom (of the sea, a glass)
zwolennik 17 supporter, follower, advocate
nie-|zły 709 not bad, pretty good <zły ~ADJ:neg
kredyt 8 loan, credit
Łódź 319 Łódź (city)
łódź 319 boat
kocha|-nie 3 darling, love <kochać ~NOM:vn
śmieć 888 piece of rubbish; scum (a person)
mylić 192 to confuse, mix up; (się) to be wrong =pomylić
po-|szuk|-iwa|-nie 3 search <poszukiwać ~NOM:vn
obraz|-ek 19 small picture, illustration <obraz ~DIM:m
cywil|-ny 0 civil, civilian <cywil ~ADJ:ny
konieczny 6 necessary, essential
o-|głosz|-enie 3 announcement, advertisement <ogłosić ~NOM:vn
po-|twierdzać 7 to confirm <potwierdzić =potwierdzić ~ASP:ipf
straż 72 guard, watch; (fire) brigade
rząd|-owy 0 government, governmental <rząd ~ADJ:owy
wy-|brzeż|-e 92 coast, seaside, shore <brzeg #out
atmosfera 28 atmosphere
postępowa|-nie 3 conduct; (legal) proceedings <postępować ~NOM:vn
owoc 62 fruit
u-|ratować 10 to save, to rescue <ratować =ratować ~ASP:pf
Katowice 175 Katowice (a city)
zdoln|-ość 9 ability, capacity, talent <zdolny ~SFX:osc
scenariusz 59 script, screenplay; scenario <scena
informować 12 to inform =poinformować
mail 358 email
za-|prosić 98 to invite <prosić =zapraszać #to a place
atak|-ować 12 to attack <atak =zaatakować ~VRB:ować
okol|-iczn|-ość 9 circumstance <okoliczny ~SFX:osc #around
rozwinąć 139 to develop; to unroll, to unfold; (się) to develop, to grow =rozwijać
po-|informować 10 to inform <informować =informować ~ASP:pf
blok 13 block; block of flats; pad (of paper)
za-|stosowa|-nie 3 application, use <zastosować ~NOM:vn
istota 20 essence; being, creature
pilot 44 pilot; tour guide
groz|-ić 606 to threaten <groza =zagrozić #|(verb)
drobny 6 small, fine; minor
prze-|bywać 18 to stay, to be (in a place) <przebyć ~ASP:ipf #through|be
za-|ufa|-nie 3 trust <zaufać ~NOM:vn
u-|sta|-l|-ić 47 to set, to agree on; to establish <stały =ustalać ~VRB:ić #make
pal|-iwo 15 fuel <palić #burn|(noun)
Robert 282 a first name
po-|pełn|-ić 39 to commit (a crime), to make (a mistake) <pełnić =popełniać #done
kadencja 2 term of office
produk|-ować 12 to produce, to make, to manufacture <produkt =wyprodukować ~VRB:ować
agent 44 agent; spy, secret agent
obawiać 327 (się) to be afraid, fear
kontynuować 12 to continue, to carry on with
skok 13 jump, leap; heist <skoczyć
zł|-o 1007 evil, wrong, harm <zły
argument 8 argument, reason (for or against)
współ-|prac|-ować 129 to cooperate, to work together <pracować #together
środk|-owy 0 middle, central <środek ~ADJ:owy
wizja 2 vision
kojarzyć 71 to associate; to know, to recognise; (się) to be associated, to make one think (of: z) =skojarzyć
od-|zyskać 33 to recover, to regain, to get back <zyskać =odzyskiwać #back
wiatr 929 wind
życz|-enie 3 wish <życzyć ~NOM:vn
towar 26 goods, product, commodity
u-|moż|-liw|-iać 18 to enable, to make possible <umożliwić =umożliwić ~ASP:ipf #|||keep …ing
martwy 0 dead, lifeless
piłk|-arz 35 footballer <piłka ~SFX:arz
za-|atak|-ować 10 to attack <atakować =atakować ~ASP:pf
lud|-owy 0 folk, people’s <lud ~ADJ:owy
realiz|-acja 2 carrying out, implementation, execution <realizować ~INTL:cja
kadra 28 staff, personnel; national team
kilkanaście 393 a dozen or so (11 to 19) <kilka
konstruk|-cja 2 construction, structure <konstruować ~INTL:cja
Janusz 101 a man’s name
koleś 645 bloke, dude; mate <kolega
zysk 13 profit, gain <zyskać
pałac 62 palace
wideo 36 video
narkotyk 13 (illegal) drug, narcotic
szczegól|-n|-ość 9 (w szczególności) in particular <szczególny ~SFX:osc
tłum 4 crowd
kapitan 58 captain
oficer 126 officer (military, police)
spokoj|-ny 6 calm, quiet, peaceful <spokój ~ADJ:ny
towarzysz|-yć 121 to accompany, to go with <towarzysz #|(verb)
wyraz 4 word; expression <wyrazić
morder|-stwo 15 murder <morderca ~SFX:stwo
o-|broń|-ca 43 defender; defence lawyer <obronić ~SFX:agent
wios|-ka 1 (small) village <wieś ~DIM:fn
przeciw|-ny 0 opposite, contrary; opposed, against <przeciw ~ADJ:ny
prasa 5 the press; (printing) press
skupić 41 to gather, to focus; (się) to concentrate =skupiać
Indie 154 India
poraż|-ka 1 defeat, failure <porazić ~NOM:ek #strike down
koszul|-ka 1 T-shirt, sports shirt <koszula ~DIM:fn
zwyknąć 166 to be in the habit (zwykł mawiać: he would often say; bookish)
ratować 12 to save, to rescue =uratować
Tomasz 97 a first name
Australia 2 Australia
ścieżka 1 path, track
z-|woln|-ić 39 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <wolny =zwalniać ~VRB:ić #make|free; slow
stop 4 stop, halt; alloy (of metals)
s-|pełn|-ić 39 to fulfil, to satisfy; (się) to come true <pełnić =spełniać #done
s-|pędzać 7 to spend (time) <spędzić =spędzić ~ASP:ipf
węgiel 924 coal; carbon
za-|skoczyć 14 to surprise, to take by surprise <skoczyć =zaskakiwać #behind
popul|-arn|-ość 9 popularity <popularny ~SFX:osc
cud 541 miracle, wonder
przy-|być 443 to arrive, to come; to increase <być =przybywać #arriving
Meksyk 13 Mexico; Mexico City
wyrażać 7 to express; (się) to express oneself, to put it (well, badly) <wyrazić =wyrazić
wizerunek 23 image, likeness
Krzysztof 58 a first name
matematyka 22 mathematics, maths
późny 6 late
u-|do-|wod|-n|-ić 39 to prove <dowód =udowadniać #make||||(verb)
po-|rozum|-ienie 3 agreement <porozumieć ~NOM:vn
odległ|-ość 9 distance <odległy ~SFX:osc
o-|pierać 7 to lean, to base (on: na); (się) to lean (on, against); to resist <oprzeć =oprzeć ~ASP:ipf
o-|czek|-iwa|-nie 3 expectation <oczekiwać ~NOM:vn
zdarzyć 108 (się) to happen, to occur =zdarzać
kilometr 51 kilometre <metr
wątpić 261 to doubt, to have doubts (about: w) =zwątpić
Wisła 937 the Vistula (a river)
sektor 51 sector
mieszać 7 to mix, stir; (się) to meddle (in: do) =wymieszać
terytorium 52 territory
komun|-ist|-yczny 0 communist <komunista ~INTL:yczny
wy-|korzysta|-nie 3 use, exploitation <wykorzystać ~NOM:vn
o-|świadcz|-enie 3 statement <oświadczyć ~NOM:vn
tablica 24 board, blackboard; number plate
akademia 2 academy, university; (school) ceremony
świadcz|-yć 71 to testify; to be a sign (of: o); to provide <świadek #|(verb)
strategia 2 strategy
roz-|miar 26 size, dimension, extent <miara #(faded)
wy-|cofać 33 to withdraw, to pull out; (się) to pull out, to back out (of: z) <cofać =wycofywać #out
wy-|bor|-ca 43 voter <wybory ~SFX:agent
po-|jedyn|-czy 21 single, individual; singular <jeden #one by one||(adjective)
różn|-ić 306 to make different; (się) to differ (from: od) <różny ~VRB:ić
s-|pełn|-iać 7 to fulfil, to satisfy; (się) to come true <spełnić =spełnić ~ASP:ipf #||keep …ing
za-|mord|-ować 10 to murder <mordować =mordować ~ASP:pf
prokurator 29 public prosecutor
po-|wieść 9 novel <powiedzieć
klucz|-owy 0 key, crucial <klucz ~ADJ:owy
księżyc 178 moon
śląsk|-i 11 Silesian <Śląsk
bram|-ka 1 goal (in sport); small gate <brama ~DIM:fn
s-|palić 47 to burn, to burn down; (się) to burn down, to get burnt <palić =spalać #down|burn
po-|wiedz|-enie 3 saying <powiedzieć ~NOM:vn
ran|-ny 0 wounded, injured; morning <rana ~ADJ:ny
żydow|-ski 11 Jewish <Żyd ~ADJ:ski
mas|-owy 0 mass, large-scale <masa ~ADJ:owy
rys|-unek 23 drawing <rysować ~NOM:ek
rzecz|pospolit|-a 822 republic (mainly of Poland), commonwealth <rzecz ~CMP:compound #thing|common
zwycięz|-ca 43 winner, victor <zwyciężyć ~SFX:agent
generał 167 general (an army officer)
tor 26 track, lane; path, course
ode-|jś|-cie 32 departure <odejść ~NOM:vn
wy-|pełn|-ić 39 to fill, to fill in; to fulfil <pełny =wypełniać ~VRB:ić #to the end
plakat 8 poster
tryb 4 mode, way, procedure; mood (in grammar)
finał 37 final (in sport); finale, ending
Węgr|-y 926 Hungary <Węgier
po-|praw|-a 5 improvement <poprawić ~NOM:zero
cisz|-a 24 silence, quiet <cichy
twardy 369 hard, tough, firm
brzeg 13 edge; shore, (river) bank
Anglia 2 England
akt|-ywn|-ość 9 activity, being active <aktywny ~SFX:osc
budzić 136 to wake, to arouse; (się) to wake up =obudzić
skutecz|-ny 6 effective <skutek ~ADJ:ny
Grecja 2 Greece
reprezent|-acja 2 (national) team; representation <reprezentować ~INTL:cja
smak 13 taste, flavour
bajka 1 fairy tale, fable; (children’s) cartoon
aparat 8 camera; apparatus; (dental) brace
po-|dwój|-ny 0 double, twofold <dwa ~ADJ:ny #(faded)
talent 8 talent, gift
puchar 26 cup (a trophy), goblet
Śląsk 16 Silesia
tragedia 2 tragedy
tom 4 volume (a book in a set)
kłamać 390 to lie, tell lies =skłamać
organiz|-ator 29 organiser <organizować #|one who
narzekać 86 to complain (about: na), moan
Julia 2 a first name
bomba 5 bomb
Rosj|-anin 151 Russian (a man) <Rosja ~SFX:inhab
s-|korzyst|-ać 284 to use, to take advantage (of: z) <korzystać =korzystać ~ASP:pf
Jarosław 58 a man’s name
śledz|-two 15 investigation, inquiry <śledzić ~SFX:stwo
kolano 15 knee
uderzyć 14 to hit, to strike; (się) to bang oneself, to bump (against: o, w) =uderzać
do-|wol|-ny 6 any (you like), free, arbitrary <wola ~ADJ:ny #as far as
komputer|-owy 0 computer- <komputer ~ADJ:owy
sekcja 2 section, department; post-mortem
mata 20 mat
Lech 97 a man’s name
kodeks 4 code (of laws or rules)
reguła 114 rule, principle
Szwecja 2 Sweden
śledz|-ić 136 to follow, to track, to spy on <ślad #|(verb)
wybaczyć 14 to forgive, to excuse =wybaczać
procedura 28 procedure
finans|-ować 12 to finance, to fund <finanse =sfinansować ~VRB:ować
za-|bój|-stwo 15 murder, killing, homicide <zabójca ~SFX:stwo
Białoruś 290 Belarus
o-|płat|-a 20 fee, charge <opłacić ~NOM:zero
u-|śmiech 73 smile <uśmiechnąć ~NOM:zero
zyskać 33 to gain, to win; to profit =zyskiwać
Berlin 64 Berlin
o-|pór 74 resistance, opposition <oprzeć ~NOM:zero
podlegać 18 to be subject to, to come under
ob-|sług|-a 49 service, staff; operation (of a machine) <obsługiwać ~NOM:zero
mieścić 689 to have room for; (się) to fit, be located =zmieścić
zrozum|-ienie 3 understanding <zrozumieć ~NOM:vn
przywódca 43 leader
zima 5 winter
z-|niszcz|-enie 3 destruction, damage <zniszczyć ~NOM:vn
mechan|-izm 4 mechanism <mechanika ~INTL:ista
dol|-ny 0 lower, bottom <dół ~ADJ:ny
nie-|waż|-ny 0 unimportant; invalid <ważny ~ADJ:neg
ćwicz|-enie 3 exercise <ćwiczyć ~NOM:vn
żółty 117 yellow
zależ|-n|-ość 9 dependence, relationship <zależny ~SFX:osc
wy-|ścig 13 race <ścigać ~NOM:zero #out
debata 20 debate
skrzydło 113 wing
zasób 213 resource, stock, supply
pacz|-ka 1 packet; parcel; group of friends <paka ~DIM:fn
o-|granicz|-ać 7 to limit, to restrict, to reduce <ograniczyć =ograniczyć ~ASP:ipf #||keep …ing
lew|-o 15 left (w lewo: to the left) <lewy
sięgać 86 to reach (for: po; up to: do) <sięgnąć =sięgnąć
koch|-any 641 dear, darling; loved <kochać ~PART:ny
przeciw|-ieństwo 15 opposite, contrast <przeciwny ~SFX:stwo
medycyna 5 medicine (the science)
za-|rejestr|-ować 10 to register, to record; (się) to register, to sign up <rejestrować =rejestrować ~ASP:pf
wydaw|-nictwo 15 publishing house, publisher <wydawać ~SFX:stwo #publish
stadion 4 stadium
cyfr|-owy 0 digital <cyfra ~ADJ:owy
turyst|-yczny 0 tourist-, for tourists <turysta ~INTL:yczny
Szczecin 64 Szczecin (a port city)
przy-|gotow|-ywać 68 to prepare, to get ready; (się) to get ready, to prepare (for: do, na) <przygotować =przygotować ~ASP:ipf
motyw 4 motive; motif, theme
sąd|-owy 0 court-, judicial, legal <sąd ~ADJ:owy
muzułmanin 209 Muslim
po-|w-|sta|-ły 48 that has arisen, formed, resulting <powstać #|||…-ed
rasa 5 race (of people); breed
wada 34 fault, defect, drawback
ruszać 7 to set off, to start; to move, to touch; (się) to move, to stir <ruszyć =ruszyć
na-|ucza|-nie 3 teaching <nauczać ~NOM:vn
uniknąć 326 to avoid, to escape =unikać
sam|-o-|bój|-stwo 15 suicide <samobójca ~SFX:stwo
głup|-ota 20 stupidity, foolishness <głupi
moda 105 fashion
wnętrze 67 interior, inside
izba 5 chamber, house (of parliament); room
wier|-ny 6 faithful, loyal <wiara ~ADJ:ny
ostatecz|-ny 6 final, ultimate <ostatek ~ADJ:ny #the last
obaw|-a 5 fear, concern <obawiać
za-|proponować 10 to suggest, to propose, to offer <proponować =proponować ~ASP:pf
finanse 226 finance, finances
z-|bliż|-ać 18 to bring closer; (się) to approach <zbliżyć =zbliżyć ~ASP:ipf #||keep …ing
realny 6 real, actual; realistic, feasible
spodnie 175 trousers
pieprz|-yć 71 to screw; to talk rubbish (both vulgar); to pepper <pieprz #|(verb)
widz 97 viewer, spectator <widzieć
mucha 134 fly (an insect); bow tie
dostarczać 7 to deliver, to supply, to provide <dostarczyć =dostarczyć
z-|łapać 182 to catch, to grab; (się) to grab hold (of: za); to get caught <łapać =łapać ~ASP:pf
s-|podobać 119 (się) to appeal (to), to be liked <podobać =podobać ~ASP:pf
emeryt|-ura 28 pension, retirement <emeryt #|-ure
podziać 766 to mislay; (się) to get to, to vanish =podziewać
infra-|struktur|-a 28 infrastructure <struktura #below
fałsz|-ywy 40 false, fake; insincere <fałsz #|(adjective)
s-|komplikować 10 to complicate; (się) to get complicated <komplikować =komplikować ~ASP:pf
wydarzyć 108 (się) to happen, to occur =wydarzać
prze-|krocz|-yć 14 to cross, to exceed, to go beyond <kroczyć =przekraczać #across
piękn|-o 15 beauty <piękny
redak|-tor 29 editor, journalist <redagować #|one who
aborcja 2 abortion
aspekt 8 aspect
książę 656 prince, duke
Brazylia 2 Brazil
show 406 show, spectacle
minim|-alny 0 minimal, minimum <minimum ~INTL:alny
grafika 22 graphics, graphic art; print
wyrazić 118 to express; (się) to express oneself, to put it (well, badly) =wyrażać
kultur|-owy 0 cultural (heritage, differences) <kultura ~ADJ:owy
mandat 8 fine, (parking) ticket; seat in parliament
trening 13 training, practice, workout <trenować
akt 352 act; (birth) certificate; nude (in art)
cień 115 shadow, shade
za-|blok|-ować 10 to block, to jam, to lock <blokować =blokować ~ASP:pf
gór|-ny 0 upper, top <góra ~ADJ:ny #top
grób 213 grave, tomb
zbroj|-ny 0 armed, military <zbroja ~ADJ:ny #arms, gear
sztucz|-ny 6 artificial, fake, false <sztuka ~ADJ:ny
po-|szuk|-iwać 109 to search for, to seek <poszukać ~ASP:ipf
do-|czekać 99 to live to see; (się) to wait and finally get <czekać #as far as
Holandia 2 the Netherlands, Holland
za-|trud|-n|-ić 39 to employ, to hire, to take on; (się) to take a job <trudnić =zatrudniać #done
dostarczyć 14 to deliver, to supply, to provide =dostarczać
u-|trat|-a 20 loss <utracić ~NOM:zero
powyż|-szy 138 the above, given above <powyżej #|of …
gen 4 gene
zdrowot|-ny 0 health, health-related <zdrowie ~ADJ:ny
łazien|-ka 1 bathroom <łaźnia ~DIM:fn
ws-|pomni|-any 0 mentioned <wspomnieć ~PART:ny
kłopot 8 trouble, problem
słyn|-ny 6 famous, renowned <słynąć ~ADJ:ny
placówka 1 institution, facility; (diplomatic) post
info 36 info <informacja
Grzegorz 97 a man’s name
kontrakt 8 contract
Lublin 64 Lublin (a city in eastern Poland)
wiersz 59 poem, verse; line (of text)
pizza 24 pizza
Korea 2 Korea
publikować 12 to publish =opublikować
filozofia 2 philosophy
po-|roz-|mawi|-ać 99 to talk, to have a talk <rozmawiać =rozmawiać #a while
grunt 8 ground, land, soil
Turcja 2 Turkey
wiecz|-ny 0 eternal, everlasting <wiek ~ADJ:ny
litera 28 letter (of the alphabet)
nóż 712 knife
kryt|-yk 17 critic, reviewer <krytyka
kula 80 ball (sphere); bullet; crutch
dziki 578 wild, savage
kieszeń 120 pocket
szlak 13 trail, route
butelka 1 bottle
szczery 873 sincere, honest, frank
znacz|-ący 21 significant, meaningful <znaczyć ~PART:acy #mean
wy-|tłumacz|-yć 14 to explain, to account for; (się) to explain oneself, to make excuses <tłumaczyć =tłumaczyć ~ASP:pf
trend 30 trend
strój 94 outfit, dress, costume
jesień 120 autumn
bzdura 28 nonsense, rubbish
anioł 499 angel
branża 24 industry, line of business
burza 24 storm, thunderstorm
faza 5 phase, stage
ciepł|-o 113 warmth, heat <ciepły
czyn 4 act, deed, action
baba 5 (often rude) woman, old woman
dama 5 lady; queen (in cards)
litera|-cki 11 literary <literat ~ADJ:ski
biskup 53 bishop
koment|-ować 12 to comment on <komentarz =skomentować ~VRB:ować
modlić 697 (się) to pray =pomodlić
żal 62 regret, sorrow; grudge
uroczyst|-ość 9 ceremony, celebration <uroczysty ~SFX:osc
Marcin 58 a first name
s-|krót 8 abbreviation; short cut; summary <skrócić ~NOM:zero
psych|-iczny 0 mental, psychological <psychika ~INTL:yczny
brama 5 gate, gateway
pan|-n|-a 198 unmarried woman, Miss; (panna młoda) bride <pan #lord|of …
nota 20 mark, score; (diplomatic) note
potęż|-ny 6 powerful, mighty; huge <potęga ~ADJ:ny
nie-|zbędny 0 essential, indispensable <zbędny ~ADJ:neg
pod-|kreślać 7 to emphasise, to stress; to underline <podkreślić =podkreślić ~ASP:ipf
koło 415 wheel; circle
księżnicz|-ka 1 princess <książę ~SFX:fem
arab|-ski 11 Arab, Arabic <Arab ~ADJ:ski
tajny 0 secret, classified
ob-|rażać 7 to offend; (się) to take offence (at: na) <obrazić =obrazić ~ASP:ipf #(faded)|strike
protest|-ować 129 to protest <protest =zaprotestować ~VRB:ować
ciąg|-ły 48 constant, continuous <ciągnąć #|…-ed
Syria 2 Syria
pras|-owy 0 press (conference, officer) <prasa ~ADJ:owy
kolekcja 2 collection
cytat 8 quotation, quote <cytować
po-|żar 26 fire, blaze <żar #all over
o-|tocz|-enie 3 surroundings <otoczyć ~NOM:vn
top 4 top (clothing); top (of a ranking)
wy-|sił|-ek 23 effort, exertion <wysilić ~NOM:ek
kupa 5 heap, pile; poo
po-|sił|-ek 23 meal <posilić ~NOM:ek
barwa 5 colour, shade; tone (of a voice)
ciasto 372 cake; dough, pastry
pasażer 126 passenger
prezyden|-cki 11 presidential <prezydent ~ADJ:ski
duma 5 pride
konieczn|-ość 9 necessity, need <konieczny ~SFX:osc
wirus 148 virus
gospodar|-stwo 15 farm; household <gospodarz ~SFX:stwo
królew|-ski 11 royal, king’s <król ~ADJ:ski
nastrój 94 mood, atmosphere <nastroić
autor|-ka 1 author (a woman) <autor ~SFX:fem
departament 8 department (of a ministry)
odwiedzać 7 to visit <odwiedzić =odwiedzić
potencjal|-ny 0 potential <potencjał ~ADJ:ny
śmiech 73 laughter, laugh <śmiać
przygoda 105 adventure
kąt 149 corner; angle
propaganda 34 propaganda
szok 13 shock
legenda 34 legend; key (to a map)
tempo 15 pace, speed, tempo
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
wy-|jaśn|-iać 7 to explain, to clarify, to clear up; (się) to become clear, to be cleared up <wyjaśnić =wyjaśnić ~ASP:ipf #||keep …ing
mają|-tek 23 property, estate, fortune <mieć ~NOM:ek
chłop 526 peasant; (informal) guy, bloke
mag|-iczny 0 magic, magical <magia ~INTL:yczny
glob|-alny 0 global, worldwide <glob ~INTL:alny
miast|-eczko 57 small town <miasto ~DIM:fn
wieża 24 tower; rook (in chess)
za-|mieszkać 33 to settle, to move in, to come to live <mieszkać =zamieszkiwać #starting
za-|trud|-n|-ienie 3 employment <zatrudnić ~NOM:vn
szary 164 grey; drab, ordinary
za-|chęc|-ać 7 to encourage <zachęcić =zachęcić ~ASP:ipf #||keep …ing
dziewięć 259 nine
pokład 30 deck; (na pokładzie) on board; (coal) seam
pozwol|-enie 3 permission, permit <pozwolić ~NOM:vn
trafiać 18 to hit (a target); to get to, to end up; (się) to turn up, to come along (of a chance) <trafić =trafić
świeży 891 fresh, recent
godny 6 worthy, dignified
defini|-cja 2 definition <definiować ~INTL:cja
ciśn|-ienie 3 pressure, blood pressure <cisnąć ~NOM:vn
okropny 6 terrible, awful, horrible
u-|ciecz|-ka 1 escape, flight <uciec ~NOM:ek
ekonomia 2 economics
u-|jawn|-ić 39 to reveal, to disclose; (się) to come to light, to show itself <jawny =ujawniać ~VRB:ić #make
funkcjonariusz 35 officer (of the police or a similar service) <funkcja
grzech 73 sin
Stanisław 58 a first name
elektron|-iczny 0 electronic <elektronika ~INTL:yczny
dokładny 6 exact, precise; thorough
koncepcja 2 concept, idea, plan
za-|groz|-ić 118 to threaten, to endanger <grozić =zagrażać
unikać 7 to avoid <uniknąć =uniknąć
do-|rosnąć 565 to grow up, to become an adult <rosnąć =dorastać #as far as
chrześcijań|-ski 11 Christian <chrześcijanin ~ADJ:ski
turysta 42 tourist
dwór 74 manor house; court; (na dworze) outside
zastanowić 985 to make (someone) think; (się) to think over =zastanawiać
kompleks 4 complex
nie-|spodzi|-anka 1 surprise <spodziewać ~NOM:ek #not
załoga 232 crew, staff, workforce
ton 4 tone, note
po-|zbyć 787 (się) to get rid of <zbyć =pozbywać #done
Józef 58 a first name
prokurat|-ura 28 public prosecutor’s office <prokurator #|-ure
gratulacj|-e 154 congratulations <gratulować
rzecznik 17 spokesperson; ombudsman, advocate
podłoga 232 floor
klatka 1 cage; stairwell; frame (of a film)
po-|da|-tk|-owy 0 tax, fiscal <podatek ~ADJ:owy
emi|-sja 2 emission; broadcast; issue (of shares) <emitować ~INTL:cja
koalicja 2 coalition
marzyć 121 to dream (of: o), daydream
złodziej 1008 thief
bateria 2 battery; mixer tap
front 8 front, front line
wzrok 13 eyesight, sight; gaze
u-|czyn|-ić 96 to make, to do (formal) <czynić =czynić ~ASP:pf
administrac|-yjny 0 administrative <administracja ~INTL:yjny
wz-|rosnąć 487 to grow, to increase, to rise <rosnąć =wzrastać #up
osob|-owy 0 personal; passenger (car, train) <osoba ~ADJ:owy
wy-|jaśn|-ienie 3 explanation <wyjaśnić ~NOM:vn
pośredni|-ctwo 15 mediation, agency; (za pośrednictwem) via <pośrednik ~SFX:stwo
śnieg 13 snow
u-|ruch|-om|-ić 41 to start (up), to launch <ruchomy =uruchamiać ~VRB:ić #make
basen 4 swimming pool; basin (of a river)
wątek 23 thread, plot, strand
toczyć 71 to roll; to wage (war); (się) to go on =potoczyć
róg 204 corner; horn
krąg 417 circle, ring
temat|-yka 22 subject matter, themes <temat ~INTL:yka
terapia 2 therapy, treatment
miliard 428 billion (a thousand million)
za-|plan|-ować 10 to plan <planować =planować ~ASP:pf
chrześcijanin 151 a Christian
podejrz|-any 0 suspicious, suspect <podejrzewać ~PART:ny
rekord 30 record (best result)
budow|-l|-any 0 building (as in building site) <budowla #||(adjective)
wy-|nagrodz|-enie 3 pay, remuneration <wynagrodzić ~NOM:vn
jaj|-ko 57 egg <jajo ~DIM:fn
piętro 158 floor, storey
depresja 2 depression
ob-|jaw 4 symptom, sign <objawić ~NOM:zero
grec|-ki 11 Greek <Grecja ~ADJ:ski
Franciszek 76 a man’s name
trudn|-ość 9 difficulty <trudny ~SFX:osc
telewiz|-or 51 television set, TV <telewizja #|thing that
kradz|-ież 72 theft, stealing <kraść #|(noun)
honor 26 honour
autor|-ski 11 author’s, copyright; original <autor ~ADJ:ski
u-|d|-any 0 successful, good (of a party, a holiday) <udać ~PART:ny
pierś 397 breast, chest
kryt|-yk|-ować 12 to criticise <krytyka =skrytykować ~VRB:ować
do-|wód|-ca 43 commander <dowodzić ~SFX:agent
ufać 86 to trust =zaufać
lokaliz|-acja 2 location, site; locating <lokalizować ~INTL:cja
msza 163 mass (in church)
metal 55 metal; heavy-metal fan (slang)
nadzór 74 supervision, oversight
przeć 795 to push, to press (for: do)
za-|pach 73 smell, scent, fragrance <pachnieć ~NOM:zero #(faded)
prezent|-acja 2 presentation <prezentować ~INTL:cja
charakteryst|-yczny 6 characteristic, typical (of: dla) <charakter ~INTL:yczny
matura 28 final secondary-school exam
o-|garnąć 90 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <garnąć =ogarniać #all around|gather
od-|nies|-ienie 3 reference <odnieść ~NOM:vn
kibic 101 fan, supporter (of a team)
gabinet 8 office, study; doctor’s surgery; cabinet
ludz|-k|-ość 9 humanity, mankind <ludzki ~SFX:osc
kilkadziesiąt 635 several dozen (20 to 99) <kilka
trzeć 392 to rub, to grate =zetrzeć
chemia 2 chemistry; chemicals; (informal) chemo
ocean 4 ocean
targ 13 market; (in the plural) trade fair
o-|kreślić 47 to define, to describe, to determine <kreślić =określać #around
kongres 4 congress, convention
drog|-owy 0 road (as in road sign), traffic <droga ~ADJ:owy
dziura 28 hole
ży|-ci|-owy 0 life, of life; practical, down-to-earth <życie ~ADJ:owy
elektr|-ownia 31 power station, power plant <elektryczny ~SFX:place
wyposażyć 14 to equip, to fit out (with: w) =wyposażać
bar 26 bar, snack bar
kapitał 37 capital (money)
dol|-ina 5 valley <dół #|(noun)
szkoda 105 a pity, a shame (szkoda, że …); harm, damage
adwokat 44 lawyer, barrister
rzeczyw|-isty 107 real, actual <rzecz #|(adjective)
inteligent|-ny 6 intelligent, clever <inteligencja ~ADJ:ny
runda 34 round (in sport, of talks)
blok|-ować 12 to block, to obstruct <blok =zablokować ~VRB:ować
drewni|-any 0 wooden <drewno #|(adjective)
u-|chwał|-a 114 resolution (a formal decision) <uchwalić ~NOM:zero
sukien|-ka 1 dress <suknia ~DIM:fn
dekada 34 decade
regul|-acja 2 regulation, adjustment <regulować ~INTL:cja
Jerzy 622 a first name
rejestr 26 register, record
komplet|-ny 6 complete, total <komplet ~ADJ:ny
obiet|-nica 24 promise <obiecać #|thing
ws-|kaź|-nik 16 indicator, pointer; index, rate <wskazać ~SFX:nik
łza 678 tear, teardrop
po-|mieszcz|-enie 3 room, space <pomieścić ~NOM:vn
cmentarz 59 cemetery, graveyard
ranking 13 ranking, league table
nomin|-acja 2 nomination, appointment <nominować ~INTL:cja
edukac|-yjny 0 educational <edukacja ~INTL:yjny
płac|-a 24 pay, wages, salary <płacić
dziedzic|-two 15 heritage, legacy, inheritance <dziedzic ~SFX:stwo
substancja 2 substance
u-|bez-|piecz|-enie 3 insurance <ubezpieczyć ~NOM:vn
skupiać 86 to gather, to focus; (się) to concentrate <skupić =skupić
dokon|-ywać 68 to carry out, to make; to accomplish; (się) to take place, to come about <dokonać =dokonać ~ASP:ipf
na-|cisk 13 pressure; emphasis, stress <naciskać ~NOM:zero
plik 13 (computer) file; bundle, wad
rejestr|-acja 2 registration; reception (at a clinic) <rejestrować ~INTL:cja
cierp|-ienie 3 suffering <cierpieć ~NOM:vn
za-|pewn|-ienie 3 assurance <zapewnić ~NOM:vn
u-|woln|-ić 39 to free, to release; (się) to free oneself, to get rid (of: od) <wolny =uwalniać ~VRB:ić #make|free
radi|-owy 0 radio <radio ~ADJ:owy
reżyser 29 (film, theatre) director
sekretarz 35 secretary (of an organisation, of state)
dialog 13 dialogue
przestrzegać 7 to obey, to observe (rules); to warn <przestrzec
u-|do-|stęp|-n|-ić 39 to make available, to share <dostępny =udostępniać ~VRB:ić #make
powtórzyć 14 to repeat; to revise (for a test); (się) to happen again; to repeat oneself =powtarzać
prze-|kracz|-ać 7 to cross, to exceed, to go beyond <przekroczyć =przekroczyć ~ASP:ipf #||keep …ing
dług 13 debt
wy-|bit|-ny 6 outstanding, eminent, distinguished <wybić ~ADJ:ny
deklar|-acja 2 declaration, statement; (tax) return <deklarować ~INTL:cja
Rzym 4 Rome
piekło 334 hell
malować 12 to paint; (się) to put on make-up; to show (on somebody’s face: na) =namalować
willa 80 villa, detached house
z-|więk|-sz|-ać 7 to increase <zwiększyć =zwiększyć ~ASP:ipf #|||keep …ing
mila 80 mile
warstwa 5 layer; (social) class
za-|prezentować 10 to present, to show <prezentować =prezentować ~ASP:pf
licencja 2 licence
spojrz|-enie 3 look, glance <spojrzeć ~NOM:vn
parafia 2 parish
pas|-ek 19 belt, strap; stripe, strip <pas ~DIM:m
parlament|-arny 0 parliamentary <parlament ~INTL:alny
dwadzieścia 574 twenty
morder|-ca 43 murderer, killer <mordować ~SFX:agent
urocz|-y 21 charming, lovely <urok
suchy 311 dry
za-|akceptować 10 to accept, to approve <akceptować =akceptować ~ASP:pf
gratulować 402 to congratulate =pogratulować
świadomy 0 aware, conscious; deliberate
o-|drob|-ina 5 a little, a bit, a touch <drobny #(faded)||(noun)
socjalny 0 social, welfare
o-|prac|-ować 10 to work out, to develop, to draw up <pracować =opracowywać #all around
z-|god|-ny 6 consistent (with: z); harmonious, agreeable <zgoda ~ADJ:ny
świnia 169 pig; swine (a person)
po-|łoż|-enie 3 location, position <położyć ~NOM:vn
kół|-ko 57 small circle; wheel; (hobby) club <koło ~DIM:fn
nie-|win|-ny 0 innocent <winny ~ADJ:neg
reagować 46 to react, to respond (to: na) =zareagować
Mateusz 101 a first name
Egipt 8 Egypt
brzuch 170 stomach, belly
zapas 4 supply, stock, reserve
walić 192 to bang, to hit; (się) to collapse =walnąć
sam|-o-|chod|-owy 0 car, motor, automotive <samochód ~ADJ:owy
cen|-ny 6 valuable, precious <cena ~ADJ:ny
język|-owy 0 language-, linguistic <język ~ADJ:owy
technikum 52 technical secondary school
eksperyment 8 experiment
ulec 450 to give in, to yield; to undergo =ulegać
brąz|-owy 0 brown; bronze <brąz ~ADJ:owy
o-|cen|-ić 96 to assess, judge; to grade <cenić =oceniać #all around
za-|łatw|-ić 41 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <łatwy =załatwiać ~VRB:ić #make
tył|-ek 19 bottom, bum <tył ~DIM:m
czyn|-n|-ość 9 activity, action, task <czynny ~SFX:osc
lada 34 counter (in a shop)
interpret|-acja 2 interpretation <interpretować ~INTL:cja
katolik 17 Catholic (a person)
zdolny 6 able, gifted; capable (of: do)
uderz|-enie 3 blow, hit, stroke <uderzyć ~NOM:vn
mem 4 meme
zdoby|-wać 7 to win, to gain, to get; to conquer; (się) to bring oneself, to summon up the courage (for: na) <zdobyć =zdobyć ~ASP:ipf #|keep …ing
pokoj|-owy 0 peace, peaceful; room (temperature) <pokój ~ADJ:owy #peace; room
dramat 8 drama; tragedy
z-|woln|-ienie 3 sick note; dismissal; exemption <zwolnić ~NOM:vn #make|free
brawo 15 bravo, well done; applause
wuj|-ek 76 uncle <wuj #|little, fondly
głód 69 hunger, famine
zawart|-ość 9 contents, content <zawrzeć ~SFX:osc #contain
senat|-or 832 senator <senat #|one who
łeb 676 head (of an animal); nut, head (informal)
twór|-cz|-ość 9 creative work, output <twórczy ~SFX:osc
krzywda 34 harm, wrong, injustice
mniej|-sz|-ość 9 minority <mniejszy ~SFX:osc
prze-|rwać 130 to interrupt, to break off, to stop <rwać =przerywać #through
dwój|-ka 1 two, number two; pair <dwa #|thing
węgier|-ski 11 Hungarian <Węgier ~ADJ:ski
spór 74 dispute, argument <spierać
autostrada 34 motorway
za-|angażować 10 to involve, to engage; (się) to get involved <angażować =angażować ~ASP:pf
frank 60 franc
godn|-ość 9 dignity; surname (formal) <godny ~SFX:osc
przyjaźń 120 friendship
od-|wołać 33 to cancel, to dismiss; (się) to appeal, to refer <wołać =odwoływać #back
plot|-ka 1 rumour, piece of gossip <pleść ~NOM:ek
urlop 4 holiday, leave (from work)
u-|koch|-any 913 beloved, favourite <kochać ~PART:ny #done
s-|pytać 33 to ask <pytać =pytać #done
potencjał 37 potential
teledysk 13 music video
energet|-ycz|-ny 0 energy-, power- (as in energy crisis) <energetyka ~ADJ:ny
wy-|chowa|-nie 3 upbringing <wychować ~NOM:vn #to the end|rear
po-|szukać 99 to look for, to have a look for <szukać =szukać ~ASP:pf
osob|-ow|-ość 9 personality <osobowy ~SFX:osc
z-|real|-izować 10 to carry out, to implement, to fulfil <realizować =realizować ~ASP:pf
samot|-ny 6 lonely, solitary, single <sam ~ADJ:ny
tym|czas|-owy 0 temporary, provisional <tymczasem ~ADJ:owy #this|time
ignorować 12 to ignore =zignorować
tęsknić 306 to miss, to long (for: za) =zatęsknić
zegar|-ek 19 watch, wristwatch <zegar ~DIM:m
ob-|niż|-yć 14 to lower, reduce; (się) to fall, to go down <niski =obniżać ~VRB:ić #make|low
strzał 37 shot <strzelić
singiel 838 single person; single (record)
lis 308 fox; sly person
z-|głasz|-ać 7 to report, to submit; (się) to come forward <zgłosić =zgłosić ~ASP:ipf #||keep …ing
słychać 27 can be heard; (co słychać?) how are things? <słyszeć
dziecięc|-y 21 children’s, child’s; childlike <dziecko
róża 24 rose
wilk 60 wolf
senat 8 senate, upper house of parliament
do-|cen|-iać 7 to appreciate, to value <docenić =docenić ~ASP:ipf #||keep …ing
drewno 245 wood, timber
stres 4 stress
za-|burz|-enie 3 disorder <zaburzyć ~NOM:vn
mazowie|-cki 11 of Mazovia (the Warsaw region) <Mazowsze ~ADJ:ski
o-|budzić 50 to wake; (się) to wake up <budzić =budzić ~ASP:pf
korona 5 crown; koruna, krona (currency)
woj|-e-|wódz|-ki 11 provincial, of a province <wojewoda ~ADJ:ski
srebr|-ny 0 silver, silvery <srebro ~ADJ:ny
sumienie 3 conscience
po-|starać 454 (się) to try, to make an effort <starać =starać ~ASP:pf
salon 4 living room, lounge; salon, showroom
wyposaż|-enie 3 equipment <wyposażyć ~NOM:vn
cal 137 inch
remont 8 renovation, repairs, redecorating
komiks 4 comic, comic book
kobiec|-y 21 feminine, female, women’s <kobieta
kwalifik|-acja 2 qualification <kwalifikować ~INTL:cja
poeta 100 poet
dystans 186 distance; detachment, reserve
święt|-ować 12 to celebrate <święto ~VRB:ować
u-|rodz|-enie 3 birth <urodzić ~NOM:vn
obiecać 235 to promise =obiecywać
Wojciech 97 a first name
oblicze 717 face (literary); (w obliczu) in the face of
z-|dążyć 992 to make it in time, to have time (to do) <dążyć =zdążać #done
błagać 18 to beg, to implore
do-|jś|-cie 32 access, approach <dojść ~NOM:vn
u-|kry|-cie 32 hiding, concealment <ukryć ~NOM:vn
okręt 8 ship, warship
banda 34 gang, bunch
Mikołaj 412 a man’s name; Santa Claus
federacja 2 federation
nie-|pełn|-o-|sprawn|-y 0 disabled <pełnosprawny ~ADJ:neg
afera 28 scandal, shady affair
akceptować 12 to accept, to approve =zaakceptować
Francuz 53 Frenchman <Francja
korzeń 115 root
po-|z-|o-|staw|-ić 41 to leave, to leave behind <zostawić =pozostawiać #behind
Czechy 84 the Czech Republic, Czechia; Bohemia
moralny 6 moral
lokal 55 premises; bar, restaurant
oper|-ator 29 operator (of a machine, a camera, a network) <operować #|one who
za-|rządz|-ać 7 to manage, to run; to order <zarządzić ~ASP:ipf #||keep …ing
postrzegać 7 to perceive, to see (as: jako) <postrzec =postrzec
terror|-ysta 42 terrorist <terror ~INTL:ista
u-|grup|-owanie 3 (political) group, party <grupa #into shape
do-|tych|czas|-owy 0 previous, existing up to now <dotychczas ~ADJ:owy
recenzja 2 review (of a book, a film)
pasja 2 passion
u-|ży|-tek 23 use <użyć ~NOM:ek #(faded)|use
wymaga|-nie 3 requirement <wymagać ~NOM:vn
domagać 86 (się) to demand, to insist on
grono 15 group, circle (of people); bunch of grapes
sam|-o-|dziel|-ny 6 independent, self-reliant <sam ~CMP:compound #self||do
za-|braknąć 972 to run out, to be missing <braknąć =brakować
dar 26 gift; talent
przy-|czyn|-ić 203 (się) to contribute (to: do) <czynić =przyczyniać #to
torba 897 bag
Gdynia 31 Gdynia (a port city)
obydwa 718 both <dwa
do-|tykać 7 to touch; to affect <dotknąć =dotknąć ~ASP:ipf
na-|rodz|-enie 3 birth (Boże Narodzenie: Christmas) <narodzić ~NOM:vn
chwalić 192 to praise; (się) to boast, to show off =pochwalić
korporacja 2 corporation, large company
kolor|-owy 40 colourful, coloured <kolor ~ADJ:owy
echo 260 echo
taśma 5 tape, band; (conveyor) belt
prze-|wid|-ywać 68 to predict, to foresee; to provide for <przewidzieć =przewidzieć ~ASP:ipf
bad|-awczy 21 research (as in team); searching (look) <badać #|(adjective)
format 8 format, size
epoka 22 epoch, era, age
róż|-owy 40 pink <róża ~ADJ:owy
prze-|szkod|-a 105 obstacle, hindrance <przeszkodzić ~NOM:zero
kosmos 4 outer space, cosmos
po-|grzeb 4 funeral <pogrzebać ~NOM:zero #done|bury
akademi|-cki 11 academic, university <akademia ~ADJ:ski
przeciętny 6 average, ordinary, mediocre
fabuła 114 plot, story (of a film or book)
referendum 52 referendum
inspir|-acja 2 inspiration <inspirować ~INTL:cja
Bydgoszcz 364 Bydgoszcz (a city in Poland)
magia 2 magic
wy-|woł|-ywać 68 to cause, to trigger; to call out <wywołać =wywołać ~ASP:ipf
s-|twierdzać 7 to state; to find, to establish <stwierdzić =stwierdzić ~ASP:ipf
zdołać 454 to manage (to do something)
serwer 51 server (computer)
toler|-ancja 2 tolerance <tolerować ~INTL:cja
Białystok 508 Białystok (a city in eastern Poland)
biblia 2 the Bible
końc|-owy 0 final, closing <koniec ~ADJ:owy
żałos|-ny 150 pitiful, pathetic; miserable <żałość ~ADJ:ny
likwid|-acja 2 closing down, liquidation, removal <likwidować ~INTL:cja
za-|łoż|-yciel 116 founder <założyć ~SFX:agent
za-|prosz|-enie 3 invitation <zaprosić ~NOM:vn
sól 851 salt
nie-|ruch|-om|-ość 9 property, real estate <nieruchomy ~SFX:osc
za-|projekt|-ować 10 to design, to plan <projektować =projektować ~ASP:pf
równ|-ość 9 equality <równy ~SFX:osc
elita 20 elite
z-|muszać 7 to force, to make (someone do something); (się) to force oneself (to: do) <zmusić =zmusić ~ASP:ipf
szyja 185 neck
strajk 13 strike (by workers)
naczelny 0 chief, head, supreme
marszałek 76 marshal; speaker (of parliament)
polec|-enie 3 order, command; recommendation <polecić ~NOM:vn #instruct, recommend
doba 191 24 hours, day and night; era
po-|czuć 155 to feel, to sense; to smell; (się) to feel, to start to feel (well, tired) <czuć =czuć ~ASP:pf
wy-|różn|-iać 7 to distinguish; (się) to stand out <wyróżnić =wyróżnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-enie 3 protection, safeguard <zabezpieczyć ~NOM:vn
ideologia 2 ideology
dieta 20 diet; travel allowance
kolej|-owy 0 railway-, rail- <kolej ~ADJ:owy #railway
limit 8 limit
zbior|-nik 16 tank, container, reservoir <zbierać ~SFX:nik
za-|angażowa|-nie 3 commitment, involvement <zaangażować ~NOM:vn
o-|skarż|-enie 3 accusation, charge <oskarżyć ~NOM:vn
publ|-iczn|-ość 9 audience, spectators, the public <publiczny ~SFX:osc
nick 703 username, (online) nickname
olej 728 oil (for cooking, for an engine)
debil 116 (insulting) moron, idiot
start|-ować 46 to start, to take off; to compete <start =wystartować ~VRB:ować
aktualiz|-acja 2 update, updating <aktualizować ~INTL:cja
częsty 107 frequent, common
za-|służ|-yć 14 to deserve, to earn (something: na) <służyć =zasługiwać #for keeps
szal|-ony 45 mad, crazy, wild <szaleć ~PART:ny
obiec|-ywać 435 to promise <obiecać =obiecać ~ASP:ipf
przed-|się|wzię|-cie 32 undertaking, venture <przedsięwziąć ~NOM:vn
u-|do-|stęp|-n|-iać 7 to make available, to share <udostępnić =udostępnić ~ASP:ipf #||||keep …ing
profesjon|-alny 0 professional <profesja ~INTL:alny
zmierzać 18 to head (for: do), to aim
feder|-alny 0 federal <federacja ~INTL:alny
Dania 2 Denmark
pra|-nie 3 laundry, washing <prać ~NOM:vn
kiepski 11 lousy, poor, bad
Karol 97 a man’s name
delikatny 6 delicate, gentle
osobny 0 separate
u-|kraść 471 to steal <kraść =kraść ~ASP:pf
świąt|-ynia 169 temple, shrine <święty ~SFX:place #holy|place
w-|zywać 7 to call, to summon; to urge <wezwać =wezwać ~ASP:ipf
lew|-ica 24 the left (in politics) <lewy #|thing
gala 80 gala, awards ceremony
nud|-ny 6 boring, dull <nuda ~ADJ:ny
masło 258 butter
mit 8 myth
u-|stanowić 181 to establish; to set (a record) <stanowić =ustanawiać #settled|lay down
logika 22 logic
rocz|-ek 811 first birthday; a year old <rok ~DIM:m
miecz 59 sword
rol|-nicz|-y 21 agricultural, farming <rolnik
szkod|-liwy 40 harmful <szkodzić ~ADJ:liwy
med|-ialny 0 media, media-friendly <media ~INTL:alny
komunikat 8 announcement, message <komunikować
kalendarz 59 calendar, diary
maksym|-alny 0 maximum, maximal <maksimum ~INTL:alny
sam|-o-|rząd 30 local government, self-government <rząd ~CMP:compound #self||government
danie 3 dish, course (of a meal)
tyl|-ny 0 back, rear <tył ~ADJ:ny
wy-|obraź|-nia 31 imagination <wyobrazić #||(noun)
przysięgać 25 to swear, to vow <przysiąc =przysiąc
wstydz|-ić 320 (się) to be ashamed, to feel embarrassed <wstyd =zawstydzić #|(verb)
rakieta 20 rocket, missile; (tennis) racket
interwen|-cja 2 intervention <interweniować ~INTL:cja
roz-|ryw|-ka 1 entertainment, fun, pastime <rozrywać ~NOM:ek
za-|stosować 10 to apply, to use; (się) to comply (with: do) <stosować =stosować ~ASP:pf
rock 16 rock (music)
nie-|bez-|piecz|-eństwo 15 danger <niebezpieczny ~SFX:stwo
sos 4 sauce, gravy, dressing
mina 5 expression, face; mine (explosive)
za-|ofer|-ować 10 to offer <oferować =oferować ~ASP:pf
podejrzewać 7 to suspect
redak|-cja 2 editorial office, editors; editing <redagować ~INTL:cja
zatoka 22 bay, gulf; sinus
sława 5 fame; celebrity
imperium 52 empire
Donald 194 a man’s name
pod-|kreślić 47 to emphasise, to stress; to underline <kreślić =podkreślać #under
tajemn|-icz|-y 21 mysterious <tajemnica
morda 34 muzzle, snout; gob (rude)
radzie|-cki 11 Soviet <rada ~ADJ:ski #council
agresja 2 aggression
po-|mor|-ski 11 of Pomerania, Pomeranian <Pomorze ~ADJ:ski #along|sea
Toruń 115 Toruń (a city)
obchód 69 round (of a ward); (plural) celebrations <obchodzić
do-|rad|-ca 43 adviser, consultant <doradzić ~SFX:agent
o-|par|-cie 32 back (of a chair); support <oprzeć ~NOM:vn
o-|kręg 13 district; (electoral) constituency <krąg #around
ginąć 398 to perish, to be killed; to get lost =zginąć
cywilizacja 2 civilisation
transmi|-sja 2 broadcast, transmission <transmitować ~INTL:cja
kumpel 660 mate, pal
reprezent|-ant 44 representative; (national) team player <reprezentować #|one who
sław|-ny 6 famous <sława ~ADJ:ny
prze-|widzieć 801 to predict, to foresee; to provide for <widzieć =przewidywać #beforehand
alternatywa 5 alternative
za-|baw|-ka 1 toy <zabawa #||thing
zajebisty 77 fucking great (vulgar, very common in slang)
za-|twierdzić 50 to approve, to confirm <twierdzić =zatwierdzać #for keeps|make firm
gitara 28 guitar
w-|stęp|-ny 0 preliminary, initial, introductory <wstęp ~ADJ:ny
gospodarz 35 farmer; host, landlord
minimum 52 minimum, at least
personel 55 staff, personnel
po-|now|-ny 0 renewed, repeated <ponowić ~ADJ:ny
żąda|-nie 3 demand <żądać ~NOM:vn
mijać 7 to pass, go by; (się) to pass each other, to just miss each other <minąć =minąć
szafa 5 wardrobe, cupboard
arena 5 arena; (international) stage, scene
standard|-owy 0 standard, usual <standard ~ADJ:owy
pań|-ski 11 your (polite, to a man); lordly <pan ~ADJ:ski
kopia 2 copy
Łukasz 101 a first name
o-|siągać 7 to achieve, to reach, to attain <osiągnąć =osiągnąć ~ASP:ipf
instrument 8 instrument
studium 52 study (of a subject); training college
spraw|-o-|zda|-nie 3 report, account <sprawa ~CMP:compound #matter||give
por 51 pore (in the skin); leek
po-|wołać 33 to appoint, to set up; (się) to refer (to: na) <wołać =powoływać #done
do-|staw|-ca 43 supplier, provider; delivery man <dostawa ~SFX:agent
Marta 20 a first name
ego 36 ego
ob-|raz|-a 5 insult, offence <obrazić ~NOM:zero
kolej|-n|-ość 9 order, sequence <kolejny ~SFX:osc
po-|przeć 156 to support, to back <przeć =popierać #along
prze-|słucha|-nie 3 interrogation, hearing; audition <przesłuchać ~NOM:vn
o-|puszczać 7 to leave, to abandon; to lower; to skip; (się) to lower oneself, to go down; to get slack (in one’s work) <opuścić =opuścić ~ASP:ipf
era 28 era, age
cud|-o 542 a marvel, a beauty <cud
u-|szkodz|-enie 3 damage <uszkodzić ~NOM:vn
kryterium 52 criterion
we-|zwa|-nie 3 call, summons <wezwać ~NOM:vn
po-|równ|-ywać 68 to compare <porównać =porównać ~ASP:ipf
smak|-ować 46 to taste, to taste good <smak =posmakować ~VRB:ować
Maciej 97 a first name
architekt|-ura 28 architecture <architekt #|-ure
nastolatek 223 teenager
papieros 66 cigarette <papier
wesel|-e 67 wedding reception, wedding <wesoły
kwas 4 acid
diabeł 557 devil
z-|bior|-owy 0 collective, group <zbiór ~ADJ:owy
Irlandia 2 Ireland
tabletka 1 tablet, pill
sowiecki 11 Soviet (often disapproving)
motyw|-acja 2 motivation <motywować ~INTL:cja
chmura 28 cloud
gwarantować 12 to guarantee =zagwarantować
skandal 55 scandal, outrage
zamknię|-cie 32 closing, closure <zamknąć ~NOM:vn
archiwum 52 archive, archives
dominować 46 to dominate, to prevail =zdominować
laptop 148 laptop
rzadki 160 rare; thin, runny, sparse
kraść 652 to steal =ukraść
za-|bronić 96 to forbid, to ban <bronić =zabraniać #shut
zaleta 20 advantage, virtue, good point
prawd|-o-|podob|-ny 6 probable, likely <prawda ~CMP:compound #truth||like
s-|przeciw 4 objection, opposition <sprzeciwić ~NOM:zero
gardło 113 throat
o-|skarż|-ony 441 the accused, defendant <oskarżyć ~PART:ny
pierścień 115 ring
prysznic 793 shower (in a bathroom)
poezja 2 poetry
star|-o-|żyt|-ny 0 ancient <stary ~CMP:compound #old||live
strzel|-ić 47 to shoot, to fire; to score (a goal) <strzała =strzelać #|(verb)
Ada 34 a woman’s name
lustro 158 mirror
inteligencja 2 intelligence; intelligentsia
awans 186 promotion, advancement
praw|-ic|-owy 0 right-wing <prawica ~ADJ:owy
kryt|-ycz|-ny 6 critical <krytyka ~ADJ:ny
u-|kończ|-yć 14 to finish, to complete <kończyć =kończyć #done
lew|-ic|-owy 0 left-wing <lewica ~ADJ:owy
bieda 34 poverty; trouble
smutek 23 sadness, sorrow
Tadeusz 101 a man’s name
mobilny 6 mobile
biologia 2 biology
konserwatywny 0 conservative
przy-|łącz|-yć 14 to attach, to connect; (się) to join in <łączyć =przyłączać #onto
łapać 217 to catch, to grab; (się) to grab hold (of: za); to get caught =złapać
absolwent 44 graduate, former student
wy-|starcz|-ający 21 sufficient <wystarczać ~PART:acy
łaska 22 grace, mercy, favour
sond|-aż 85 opinion poll, survey <sondować #|-age
z-|nikać 18 to disappear, to vanish <zniknąć =zniknąć ~ASP:ipf
anime 36 anime (Japanese animation)
sojusz 849 alliance
kościel|-ny 0 church, ecclesiastical <kościół ~ADJ:ny
pożycz|-ka 1 loan <pożyczyć ~NOM:ek
warzywo 15 vegetable
now|-ość 9 novelty, new product <nowy ~SFX:osc
negocj|-acj|-e 154 negotiations, talks <negocjować #|-tion
indyj|-ski 11 Indian (of India) <Indie ~ADJ:ski
wdzięcz|-ny 6 grateful; graceful <wdzięk ~ADJ:ny #thanks; charm
pierwot|-ny 6 original, primary; primeval <pierwszy ~ADJ:ny
koszula 80 shirt
nie-|wol|-nik 17 slave <niewola ~SFX:nik
przeraż|-ający 21 terrifying <przerażać ~PART:acy
kolumna 5 column; loudspeaker
szkodz|-ić 211 to harm, to be bad for <szkoda =zaszkodzić #|(verb)
rad|-ny 168 councillor <rada ~ADJ:ny #council
po-|gadać 99 to have a chat <gadać =gadać #a while
szczegół|-owy 40 detailed <szczegół ~ADJ:owy
gang 13 gang
zł|-ość 9 anger, spite <zły ~SFX:osc
zagadnienie 3 issue, question, problem
słuszny 6 right, fair, justified
transakcja 2 transaction, deal
wy-|budować 10 to build, to construct <budować =budować #done
Portugalia 2 Portugal
wyraź|-ny 6 clear, distinct <wyrazić ~ADJ:ny
s-|kontakt|-ować 242 to put in touch; (się) to get in touch <kontaktować =kontaktować ~ASP:pf
świątecz|-ny 0 Christmas, holiday, festive <święto ~ADJ:ny #holiday
o-|taczać 7 to surround <otoczyć =otoczyć ~ASP:ipf
areszt 8 custody, arrest; detention centre
Tom 58 a man’s name
po-|twierdz|-enie 3 confirmation <potwierdzić ~NOM:vn
trój|-ka 1 three, number three; group of three <trzy #|thing
po-|sług|-iwać 779 (się) to use, to make use of <posłużyć =posłużyć ~ASP:ipf
prze-|chow|-ywać 68 to store, to keep <przechować =przechować ~ASP:ipf #through|keep
s-|tar|-cie 32 clash <zetrzeć ~NOM:vn #together
czołg 13 tank (military) <czołgać
od-|szkod|-owanie 3 compensation, damages <szkoda #un-
młodz|-ież|-owy 0 youth, for young people <młodzież ~ADJ:owy
żądać 7 to demand =zażądać
atrakc|-yjny 6 attractive <atrakcja ~INTL:yjny
ścigać 7 to chase, to pursue; (się) to race
skarga 49 complaint
dziesiąt|-ka 1 ten, number ten; (plural) dozens <dziesięć #|thing
chuj|-owy 0 shitty, crap (vulgar) <chuj ~ADJ:owy
słow|-nik 16 dictionary <słowo ~SFX:nik
wy-|produk|-ować 10 to produce, to manufacture <produkować =produkować ~ASP:pf
rus|-ki 11 Russian (informal, often rude); Ruthenian <Ruś ~ADJ:ski
kost|-ka 1 cube; ankle; dice <kość ~DIM:fn
sfera 28 sphere, area
trag|-iczny 6 tragic <tragedia ~INTL:yczny
pieśń 750 song (solemn or traditional), hymn
grosz 59 grosz (a hundredth of a zloty)
o-|prac|-owa|-nie 3 study, paper; working out <opracować ~NOM:vn
Edward 194 a man’s name
sprawować 12 to hold (power, office); (się) to behave
dysk 13 disk, hard drive; discus
liść 671 leaf
kompetencja 2 competence, skill; powers (in the plural)
głos|-ić 224 to proclaim, to preach <głos #|(verb)
olbrzym|-i 56 huge, gigantic <olbrzym
dyskutować 12 to discuss, to debate =przedyskutować
Stefan 58 a man’s name
wład|-ca 43 ruler, sovereign <władać ~SFX:agent
zlec|-enie 3 commission, order (for work) <zlecić ~NOM:vn
z-|głosz|-enie 3 application, report <zgłosić ~NOM:vn
alternatyw|-ny 0 alternative <alternatywa ~ADJ:ny
integr|-acja 2 integration <integrować ~INTL:cja
Ukrain|-iec 233 Ukrainian (a man) <Ukraina ~SFX:inhab
z-|walcz|-ać 7 to fight, to combat <zwalczyć =zwalczyć ~ASP:ipf #||keep …ing
kolonia 2 colony; summer camp (in the plural)
komór|-k|-owy 0 mobile (of a phone); cellular, cell- <komórka ~ADJ:owy
gol 262 goal (in sport)
straż|-nik 17 guard, warden <straż ~SFX:nik
Kinga 49 a woman’s name
męcz|-yć 71 to tire, torment; (się) to get tired <męka =zmęczyć #|(verb)
u-|praw|-n|-ienie 3 entitlement, right <uprawnić ~NOM:vn
pakiet 8 package, packet, bundle
u-|moż|-liw|-ić 41 to enable, to make possible <możliwy =umożliwiać ~VRB:ić #make
towarzysz 35 companion; comrade
po-|cisk 13 missile, shell, bullet <ciskać ~NOM:zero #off
orient|-acja 2 orientation; sense of direction <orientować ~INTL:cja
centrala 80 headquarters, head office; switchboard
łańcuch 170 chain
wy-|klucz|-yć 14 to exclude, to rule out <klucz =wykluczać #out||(verb)
presja 2 pressure
Argentyna 5 Argentina
wielkopols|-ki 11 of Greater Poland (Wielkopolska) <Wielkopolska ~ADJ:ski
turyst|-yka 22 tourism <turysta ~INTL:yka
technolog|-iczny 0 technological <technologia ~INTL:yczny
plemię 277 tribe
Rafał 167 a man’s name
sprzątać 7 to clean, to tidy up, to clear away =posprzątać
brzydki 160 ugly; nasty, bad
Iran 4 Iran
legia 2 legion (as in the French Foreign Legion)
u-|czc|-iwy 40 honest, fair <uczcić #||(adjective)
konwencja 2 convention
wy-|puścić 79 to let out, to release; to drop <puścić =wypuszczać #out
głod|-ny 6 hungry <głód ~ADJ:ny
aktor|-ka 1 actress <aktor ~SFX:fem
u-|szkodz|-ić 50 to damage, to injure <szkodzić =uszkadzać #done
ze-|psuć 102 to break, to spoil, to ruin; (się) to break down; to go off (food) <psuć =psuć ~ASP:pf
pod-|sum|-owa|-nie 3 summary <podsumować ~NOM:vn
rozum 4 reason, mind, intellect
dążyć 171 to strive (for: do), to aim (at: do)
chwał|-a 114 glory <chwalić
od-|mien|-ny 0 different, dissimilar <odmienić ~ADJ:ny
wirtualny 0 virtual
odpowied|-nik 16 equivalent, counterpart <odpowiedni ~SFX:nik
za-|trud|-n|-iać 7 to employ, to hire, to take on <zatrudnić =zatrudnić ~ASP:ipf #|||keep …ing
leś|-ny 0 forest, woodland <las ~ADJ:ny
dyskrymin|-acja 2 discrimination <dyskryminować ~INTL:cja
z-|badać 33 to examine, to investigate, to test <badać =badać ~ASP:pf
o-|toczyć 14 to surround, to encircle <toczyć =otaczać #around
po-|wietrz|-ny 0 air, aerial <powietrze ~ADJ:ny
próg 204 threshold, doorstep
sport|-owiec 124 sportsman, athlete <sportowy ~SFX:agent
cytować 12 to quote, to cite =zacytować
legalny 6 legal, lawful
totalny 0 total, complete
liberal|-ny 6 liberal <liberał ~ADJ:ny
ambasador 354 ambassador
Irak 13 Iraq
obręb 4 area, bounds; (w obrębie) within
korytarz 59 corridor, hallway
grzyb 308 mushroom, fungus
od-|czuwać 7 to feel, to sense <odczuć =odczuć ~ASP:ipf
wyraż|-enie 3 expression <wyrazić ~NOM:vn
brud|-ny 6 dirty <brud ~ADJ:ny
za-|tytuł|-ować 65 to title, to give a title to <tytułować =tytułować ~ASP:pf
cola 2 cola
do-|puścić 79 to allow, to admit; (się) to commit (a crime) <puścić =dopuszczać #as far as
przywilej 62 privilege
metro 216 underground, metro
cen|-ić 524 to value, to think highly of <cena #|(verb)
pop 4 pop (music)
gór|-ski 11 mountain-, of the mountains <góra ~ADJ:ski
za-|wiesić 98 to hang up; to suspend; (się) to freeze, to hang (of a computer) <wieszać =zawieszać #for keeps
po-|pełn|-iać 7 to commit (a crime), to make (a mistake) <popełnić =popełnić ~ASP:ipf #||keep …ing
portret 8 portrait
we-|zwać 130 to summon, to call <zwać =wzywać #up
warta 20 guard, guard duty
junior 29 junior (in sport or a firm)
bój 94 battle, combat
kontynent 8 continent
Mariusz 101 a man’s name
instal|-acja 2 installation; wiring, pipework <instalować ~INTL:cja
s-|kład|-nik 16 ingredient, component <skład ~SFX:nik
szerok|-ość 9 width, breadth; latitude <szeroki ~SFX:osc
gór|-nik 17 miner <góra ~SFX:nik
puścić 79 to let go, to release; to play (music) =puszczać
o-|płacać 7 to pay, to pay for; (się) to be worth it <opłacić =opłacić ~ASP:ipf
Agnieszka 1 a first name
paznokieć 420 nail (on a finger or toe)
między-|czas 4 (w międzyczasie) in the meantime <czas #between
priorytet 8 priority
śliczny 6 lovely, pretty
kuzyn 53 cousin
za-|mieścić 79 to publish, to post, to place <mieścić =zamieszczać #to a place
za-|liczać 7 to count (among: do); to pass, to complete <zaliczyć =zaliczyć ~ASP:ipf
u-|kar|-ać 485 to punish <karać =karać ~ASP:pf
wykonaw|-ca 43 performer; contractor <wykonać ~SFX:agent
Antoni 500 a man’s name
po-|równ|-ać 33 to compare <równać =porównywać #done
ob-|sług|-iwać 109 to serve (customers); to operate (a machine); (się) to serve oneself, to help oneself <obsłużyć =obsłużyć ~ASP:ipf
wor|-ek 19 sack, bag <wór ~DIM:m
na-|rusz|-enie 3 violation <naruszyć ~NOM:vn #(faded)|touch, move
laboratorium 52 laboratory, lab
dot|-acja 2 subsidy, grant <dotować ~INTL:cja
rocz|-nik 16 year group, vintage; yearbook <roczny ~SFX:nik
oś 290 axis; axle
waluta 20 currency
domena 5 domain, field; (internet) domain
gest 88 gesture
gust 610 taste (what one likes)
ropa 5 crude oil, petroleum; pus
po-|dziwiać 7 to admire <dziwić #(faded)|wonder
wóz|-ek 19 pram, pushchair; trolley; wheelchair <wóz ~DIM:m
szal|-eń|-stwo 15 madness, craze <szalony ~SFX:stwo
tego|rocz|-ny 0 this year’s <rok ~CMP:compound #this|year
kontrowers|-yjny 0 controversial <kontrowersja ~INTL:yjny
komun|-ista 42 communist <komunizm ~INTL:ista
o-|pan|-ować 10 to bring under control; to master (a skill); (się) to control oneself, to calm down <panować =opanowywać #all over|master
chęt|-ny 6 willing, eager, keen <chęć ~ADJ:ny
przepływ 4 flow <przepływać
za-|głos|-ować 81 to vote <głosować =głosować ~ASP:pf
staw 4 pond; joint (in the body)
ob-|wód 69 circumference; circuit; district <obwodzić ~NOM:zero
potwór 785 monster
współ-|prac|-ownik 17 co-worker, associate, collaborator <pracownik
Beata 20 a woman’s name
biolog|-iczny 0 biological <biologia ~INTL:yczny
prze-|ję|-cie 32 takeover; excitement <przejąć ~NOM:vn
przed|-ni 56 front, at the front <przód #|(adjective)
zdrad|-a 34 betrayal, treason; infidelity <zdradzić
łódz|-ki 11 of Łódź <Łódź ~ADJ:ski
areszt|-owa|-nie 3 arrest <aresztować ~NOM:vn
wisieć 936 to hang
wz-|górz|-e 67 hill <góra #up
Litwa 5 Lithuania
u-|zbro|-ić 165 to arm; to equip <zbroić =uzbrajać #|arms, gear|(verb)
biznes|-owy 0 business (as in business plan) <biznes ~ADJ:owy
kult 8 cult, worship
van 66 van, people carrier
końc|-ówka 1 ending, final part; tip <końcowy
sprawiedliwy 40 just, fair
ankieta 20 survey, questionnaire
statystycz|-ny 0 statistical; average <statystyka ~ADJ:ny
flota 20 fleet
docierać 18 to reach, to get (to: do) <dotrzeć =dotrzeć
Rzeszów 229 Rzeszów (a city in Poland)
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
gromadz|-ić 136 to gather, to collect; (się) to gather; to pile up <gromada =zgromadzić #|(verb)
od-|woła|-nie 3 appeal; cancellation <odwołać ~NOM:vn
emigr|-acja 2 emigration, exile <emigrować ~INTL:cja
rol|-ny 0 agricultural, farm <rola ~ADJ:ny #farmland
Opole 331 Opole (a city)
czekolada 34 chocolate
kopać 217 to dig; to kick =wykopać
naczynie 3 dish, vessel, container
u-|sta|-l|-enie 3 finding, arrangement <ustalić ~NOM:vn
makijaż 85 make-up
z-|gromadz|-ić 50 to gather, to collect, to assemble; (się) to gather, to assemble; to pile up <gromadzić =gromadzić ~ASP:pf
filtr 357 filter
po-|lecieć 340 to fly, to go by plane; to rush off <lecieć =lecieć #off
s-|kraj|-ny 6 extreme; outermost <skraj ~ADJ:ny
szykować 12 to prepare, to get ready; (się) to get (oneself) ready =przyszykować
za-|pal|-enie 3 inflammation <zapalić ~NOM:vn #starting|burn
Szwajcaria 2 Switzerland
spektakl 55 performance, show, play
nagły 145 sudden, urgent
tendencja 2 tendency, trend
wy-|buchnąć 950 to explode, to erupt, to break out <buchnąć =wybuchać #out
dziewczę 127 girl (literary); (plural) girls
trawa 5 grass
randka 1 date (a romantic meeting)
wart|-ości|-owy 40 valuable <wartość ~ADJ:owy
orzeł 731 eagle; (orzeł czy reszka) heads
Zbigniew 58 a man’s name
świade|-ctwo 15 certificate, school report; testimony <świadek ~SFX:stwo
meksyk|-ański 11 Mexican <Meksyk ~ADJ:ski
figura 28 figure, shape; statue; chess piece
ćwiczyć 71 to practise, to exercise, to train =poćwiczyć
bank|-owy 0 bank (as in bank account), banking <bank ~ADJ:owy
Bruksela 2 Brussels
antena 5 aerial, antenna; (na antenie) on air
po-|z-|o-|staw|-iać 7 to leave, to leave behind <pozostawić =pozostawić ~ASP:ipf #||||keep …ing
łapa 5 paw; hand, mitt (informal)
toaleta 20 toilet
mokry 164 wet
nagi 221 naked, bare
obywatel|-stwo 15 citizenship <obywatel ~SFX:stwo
surowy 40 raw; strict, severe, harsh
mięsień 427 muscle <mięso
gubernator 29 governor
inwest|-or 29 investor <inwestować #|one who
rezygn|-acja 2 resignation, giving up <rezygnować ~INTL:cja
krawędź 315 edge, brink
kij 178 stick, pole
praw|-ica 24 the right (in politics) <prawy #|thing
kancelaria 2 law firm, office; chancellery
za-|liczyć 14 to pass (a course); to count (among: do) <liczyć =zaliczać #for keeps
ś-|cis|-ły 479 strict, exact; close, tight <ścisnąć #||…-ed
Norwegia 2 Norway
konsum|-ent 44 consumer <konsumować #|one who
gwaranc|-ja 2 guarantee, warranty <gwarantować #|(noun)
deska 1 board, plank
izrael|-ski 11 Israeli <Izrael ~ADJ:ski
stara|-nie 3 effort <starać ~NOM:vn
smok 60 dragon
z-|nies|-ienie 3 abolition (nie do zniesienia: unbearable) <znieść ~NOM:vn
od-|dych|-ać 18 to breathe <dech =odetchnąć #(faded)||(verb)
ambasada 34 embassy
Ryszard 194 a man’s name
tok 13 course, progress; (w toku) under way
kamien|-ica 24 town house, old block of flats <kamień #|thing
generacja 2 generation
polka 1 polka (the dance)
Aleksander 286 a man’s name
tabela 80 table (of data), chart
wy-|płat|-a 20 payment, pay; withdrawal <wypłacić ~NOM:zero
po-|wiąza|-nie 3 link, connection <powiązać ~NOM:vn
prywatn|-ość 9 privacy <prywatny ~SFX:osc
klinika 22 clinic, teaching hospital
Olsztyn 64 Olsztyn (a city in north-east Poland)
ulegać 18 to give in, to yield; to undergo <ulec =ulec
Kazimierz 412 a man’s name; Kazimierz (a town)
wzajemny 0 mutual, reciprocal
apel 55 appeal; assembly, roll call
piłk|-ar|-ski 11 football (match, club) <piłkarz ~ADJ:ski
tron 4 throne
pojemn|-ość 9 capacity, volume <pojemny ~SFX:osc
traktowa|-nie 3 treatment <traktować ~NOM:vn
zupa 5 soup
za-|mieszk|-iwać 109 to inhabit, to live in <zamieszkać =zamieszkać ~ASP:ipf #(faded)
krowa 95 cow
transfer 26 transfer
duch|-owy 0 spiritual <duch ~ADJ:owy
kilkaset 636 several hundred <kilka
Sara 28 a woman’s name
cenzura 28 censorship
radykalny 6 radical, drastic
lek|-ar|-ski 11 medical, doctor’s <lekarz ~ADJ:ski
za-|sług|-a 49 merit, credit, service <zasłużyć ~NOM:zero
czoł|-owy 0 leading, foremost; head-on <czoło ~ADJ:owy #front
Smoleńsk 16 Smolensk (a city in Russia)
tygod|-nik 16 weekly (magazine) <tydzień ~SFX:nik
zabytek 23 historic building, monument, relic
organizac|-yjny 0 organisational <organizacja ~INTL:yjny
lubel|-ski 11 Lublin, of Lublin <Lublin ~ADJ:ski
Jakub 58 a first name
nie-|po-|trzeb|-ny 0 unnecessary, not needed <potrzebny ~ADJ:neg
dziwka 1 whore (vulgar)
dyscyplina 5 discipline; branch (of sport, science)
prze-|nies|-ienie 3 transfer <przenieść ~NOM:vn
wy-|twarzać 7 to produce, to make, to generate <wytworzyć =wytworzyć ~ASP:ipf
suka 22 female dog; bitch (an insult)
chaos 4 chaos
lew 669 lion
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
ob-|alić 47 to overthrow, topple; to refute <walić =obalać #over|knock down
sam|-o-|rząd|-owy 0 local-government, municipal <samorząd ~ADJ:owy
miękki 160 soft
Słowacja 2 Slovakia
śmierdzieć 889 to stink, to smell bad
skutecz|-n|-ość 9 effectiveness <skuteczny ~SFX:osc
szyba 5 window pane, sheet of glass
Małgorzata 20 a first name
nie-|licz|-ny 0 few, not many <liczny ~ADJ:neg
po-|rząd|-ny 6 decent, respectable; tidy; proper <porządek ~ADJ:ny #along|row
geniusz 35 genius
płuco 260 lung
polecić 70 to recommend; to instruct, to order =polecać
pod-|wyż|-ka 1 rise (in pay, in prices) <podwyższyć ~NOM:ek #up|high
po-|rwać 130 to kidnap, to hijack; to sweep away; to tear <rwać =porywać
przyjazn|-y 461 friendly <przyjaźń
od-|set|-ek 19 percentage, proportion; (plural) interest (on money) <sto #from||thing
płat|-ny 0 paid, payable, not free <płacić ~ADJ:alny
bad|-acz 35 researcher, scholar <badać ~SFX:agent
hit 8 hit, big success
katedra 28 cathedral; university department
czyn|-ny 0 active; open (of a shop) <czyn ~ADJ:ny
polowa|-nie 3 hunt, hunting <polować ~NOM:vn
tarcza 24 shield; target; dial, disc
Roman 58 a man’s name
czapka 1 cap, hat
koszmar 26 nightmare
etniczny 0 ethnic
ture|-cki 11 Turkish <Turek ~ADJ:ski
portfel 137 wallet; portfolio
pistolet 8 pistol, gun
płacz 62 crying, weeping <płakać
za-|wiesz|-enie 3 suspension <zawiesić ~NOM:vn
płaski 11 flat
marny 6 poor, meagre, miserable
kardynał 167 cardinal
notat|-ka 1 note, memo <notować ~NOM:ek
o-|strzeż|-enie 3 warning <ostrzec ~NOM:vn
kształt|-ować 12 to shape, form; (się) to take shape, to form <kształt =ukształtować ~VRB:ować
raj 62 paradise
formuła 114 formula, set form of words
log|-iczny 6 logical <logika ~INTL:yczny
Austria 2 Austria
identyczny 0 identical
stal 251 steel
z-|mierz|-yć 14 to measure; (się) to face, to take on <mierzyć =mierzyć ~ASP:pf
znakomity 117 excellent, superb, outstanding
wy-|wodz|-ić 136 to derive; (się) to come (from: z) <wodzić =wywieść #out
osa 5 wasp
z-|bliż|-yć 14 to bring closer; (się) to approach <bliski =zbliżać ~VRB:ić #together
tura 28 round (of voting, talks)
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
czerpać 217 to draw, to get, to derive (from: z) =zaczerpnąć
Barcelona 5 Barcelona
psycho|-log|-iczny 0 psychological <psychologia ~INTL:yczny
paszport 8 passport
protokół 255 minutes, official report; protocol
projekt|-ować 12 to design, to plan <projekt =zaprojektować ~VRB:ować #design
akcent 8 accent; stress, emphasis
Chicago 36 Chicago
o-|kręg|-owy 0 district, regional <okręg ~ADJ:owy
u-|ję|-cie 32 shot, take; approach; capture <ująć ~NOM:vn
klimat|-yczny 0 climate-, climatic; atmospheric <klimat ~INTL:yczny
Arab 58 an Arab
krzyk 13 shout, scream, cry <krzyczeć
u-|mieszczać 7 to place, to put <umieścić =umieścić ~ASP:ipf #settled|place
egzeku|-cja 2 execution; enforcement (of a debt) <egzekwować ~INTL:cja
brazylij|-ski 11 Brazilian <Brazylia ~ADJ:ski
team 4 team
studen|-cki 11 student-, students’ <student ~ADJ:ski
pudeł|-ko 57 box, small box <pudło ~DIM:fn
wy-|pełn|-iać 7 to fill, to fill in; to fulfil <wypełnić =wypełnić ~ASP:ipf #||keep …ing
za-|bez-|piecz|-yć 14 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <bezpieczny =zabezpieczać ~VRB:ić #for keeps|without|care
od-|d|-any 0 devoted <oddać ~PART:ny #away|give
toreb|-ka 1 handbag; small bag, packet <torba ~DIM:fn
za-|ginąć 146 to go missing, to get lost <ginąć =ginąć #away
o-|czyśc|-ić 79 to clean, to purify; to clear (of blame) <czyścić =oczyszczać #all over
oryginał 37 original
półka 1 shelf
oszczędn|-ość 9 saving, thrift; (oszczędności) savings <oszczędny ~SFX:osc
Madryt 8 Madrid
mierz|-yć 71 to measure; to try on; to aim (at: do) <miara =zmierzyć #|(verb)
z-|biór|-ka 1 collection, fundraiser; assembly <zbierać ~NOM:ek #together
zapyta|-nie 3 query, inquiry <zapytać ~NOM:vn
Kijów 229 Kyiv
ceremonia 2 ceremony
tag 13 tag (on a web page)
homo|seksual|-ny 0 homosexual, gay <seksualny ~CMP:compound #same|sexual
piasek 23 sand
cierp|-liw|-ość 9 patience <cierpliwy ~SFX:osc
ze-|mst|-a 234 revenge <zemścić #|avenge
pielęgn|-iar|-ka 1 nurse (a woman) <pielęgnować ~SFX:fem #|one who
manipul|-acja 2 manipulation <manipulować ~INTL:cja
szkło 334 glass (the material)
od-|czu|-cie 32 feeling, sensation <odczuć ~NOM:vn
kosz 59 basket, bin; basketball (informal)
skromny 6 modest, humble
za-|trzyma|-nie 3 arrest, detention; stopping <zatrzymać ~NOM:vn
islam|-ski 11 Islamic <islam ~ADJ:ski
fotograf|-iczny 0 photographic <fotografia ~INTL:yczny
po-|stanow|-ienie 3 decision, resolution <postanowić ~NOM:vn #done|decide
daw|-ka 1 dose <dawać ~NOM:ek
rzym|-ski 11 Roman <Rzym ~ADJ:ski
dochodz|-enie 3 investigation <dochodzić ~NOM:vn
puszcza 24 primeval forest, wilderness
smacz|-ny 6 tasty, delicious <smak ~ADJ:ny
uniwersalny 6 universal; all-purpose
za-|reagować 242 to react, to respond <reagować =reagować ~ASP:pf
robocz|-y 21 working, work; draft <robota
inspirować 12 to inspire =zainspirować
ewolucja 2 evolution
alarm 4 alarm, alert
Dawid 194 a man’s name
przod|-ek 76 ancestor, forefather <przód #|one who
kurtka 1 jacket
parking 13 car park
mieszk|-alny 0 residential, for living in <mieszkać ~ADJ:ny
Maryja 321 the Virgin Mary
bez-|roboci|-e 67 unemployment <robota
granicz|-ny 0 border-, frontier- <granica ~ADJ:ny
powiat|-owy 0 county, district <powiat ~ADJ:owy
boles|-ny 150 painful, sore <ból ~ADJ:ny
tunel 55 tunnel
za-|rob|-ek 23 earnings, pay <zarobić ~NOM:ek
witryna 5 website; shop window, display case
potęga 49 power, might
roz-|szerz|-yć 14 to widen, to extend, to expand; (się) to widen, to spread <szerzyć =rozszerzać #outwards
po-|godzić 768 to reconcile; (się) to make up, to accept <godzić =godzić ~ASP:pf
po-|rad|-a 34 advice, consultation <poradzić ~NOM:zero
na-|razić 118 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <razić =narażać #|strike
na-|rod|-ow|-ość 9 nationality, ethnicity <narodowy ~SFX:osc
pragn|-ienie 3 desire, wish; thirst <pragnąć ~NOM:vn
rozsąd|-ny 6 sensible, reasonable <rozsądek ~ADJ:ny
serb|-ski 11 Serbian <Serbia ~ADJ:ski
duch|-owny 0 clergyman; clerical, of the clergy <duch ~ADJ:ny
atom|-owy 0 atomic, nuclear <atom ~ADJ:owy
opiek|-un 58 guardian, carer, supervisor <opieka #|one who
kłócić 293 (się) to quarrel, argue =pokłócić
meta 20 finishing line, finish
tlen 4 oxygen
socjal|-ist|-yczny 0 socialist <socjalista ~INTL:yczny #social
prze-|sła|-nie 3 message (of a book, a film) <przesłać ~NOM:vn
twierdza 24 fortress, stronghold
jama 5 pit, den, burrow; cavity
wąż 921 snake; hose
ze-|rwać 130 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <rwać =zrywać #off
ryj 178 snout (of a pig); mug, face (rude) <ryć
z-|dziw|-ić 41 to surprise; (się) to be surprised <dziwić =dziwić ~ASP:pf
moneta 20 coin
nie-|poko|-ić 705 to worry, disturb; (się) to be anxious <niepokój =zaniepokoić #|peace|(verb)
grup|-owy 0 group-, collective <grupa ~ADJ:owy
niedźwiedź 318 bear
s-|pełn|-ienie 3 fulfilment <spełnić ~NOM:vn
do-|rastać 18 to grow up; to measure up (to: do) <dorosnąć =dorosnąć ~ASP:ipf
prze-|praszać 18 to apologise, to say sorry <przeprosić =przeprosić ~ASP:ipf
z-|decydow|-any 0 determined, firm; decided <zdecydować ~PART:ny
tatu|-aż 85 tattoo <tatuować #|-age
rywal 116 rival
jedn|-ość 9 unity, oneness <jeden ~SFX:osc
z-|mniej|-sz|-ać 7 to reduce, to decrease; (się) to decrease, to get smaller <zmniejszyć =zmniejszyć ~ASP:ipf #|||keep …ing
sztab 4 headquarters, (general) staff; team
masakra 28 massacre; disaster (informal)
zależ|-ny 0 dependent (on: od) <zależeć ~ADJ:ny
nurt 8 current, stream; trend
od-|dal|-ić 47 to dismiss (a claim); (się) to move away <daleki =oddalać ~VRB:ić #away
wy-|ląd|-ować 81 to land; to end up (somewhere) <lądować =lądować ~ASP:pf
sprzyjać 18 to favour, to be good for
teatr|-alny 0 theatre-, theatrical <teatr ~INTL:alny
rywaliz|-acja 2 rivalry, competition <rywalizować ~INTL:cja
po-|mijać 7 to leave out, to omit, to pass over <pominąć =pominąć ~ASP:ipf
przekon|-ywać 799 to persuade, to try to convince <przekonać =przekonać ~ASP:ipf
wąski 920 narrow, tight
wy-|chować 33 to bring up, to raise; (się) to grow up, to be brought up <chować =wychowywać #to the end|rear
Artur 126 a man’s name
blok|-ada 34 blockade, block; lock <blokować #|(noun)
korek 19 cork, stopper; traffic jam
o-|głasz|-ać 7 to announce, to declare <ogłosić =ogłosić ~ASP:ipf #||keep …ing
charakter|-yzować 12 to characterise; (się) to be characterised by <charakter =scharakteryzować ~VRB:ować
hymn 4 anthem, hymn
homo|seksual|-ista 42 homosexual, gay man <homoseksualny
Karol|-ina 5 a woman’s name <Karol #|(noun)
panel 55 panel; panel discussion; laminate floorboard
za-|skocz|-enie 3 surprise <zaskoczyć ~NOM:vn
po-|mylić 47 to mix up; (się) to make a mistake <mylić =mylić ~ASP:pf
skała 114 rock, crag
uczestni|-ctwo 15 participation <uczestnik ~SFX:stwo
regulamin 4 rules, regulations
słab|-ość 9 weakness <słaby ~SFX:osc
etat 8 permanent post, full-time job
lina 5 rope, cable
swoboda 105 freedom, ease
słowa|-cki 11 Slovak <Słowak ~ADJ:ski
intelekt|-ualny 0 intellectual <intelekt ~INTL:alny
gniew 4 anger, wrath
metal|-owy 0 metal, made of metal <metal ~ADJ:owy
gniazdo 595 nest; electric socket
autorytet 8 authority; a respected figure, role model
do-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <stosować =dostosowywać #to fit
zdraj|-ca 43 traitor <zdradzić ~SFX:agent
trwa|-nie 3 duration <trwać ~NOM:vn
Adrian 58 a man’s name
ów|czes|-ny 152 of that time, the then <czas ~CMP:compound #that|time
od-|bud|-owa 95 rebuilding, reconstruction <odbudować #||(noun)
słuch|-awka 1 (phone) receiver, earphone, headphone <słuchać ~SFX:tool #hear|thing for
świecić 293 to shine, to glow; (się) to be on (of a light); to gleam =zaświecić
u-|kończ|-enie 3 completion <ukończyć ~NOM:vn
szkol|-nictwo 15 education system, schools <szkolny ~SFX:stwo
poniż|-szy 138 the following, given below <poniżej #|of …
ław|-ka 1 bench; (school) desk <ława ~DIM:fn
wrażliwy 40 sensitive (to: na)
chrześcijań|-stwo 15 Christianity <chrześcijanin ~SFX:stwo
skrzyn|-ka 1 box, crate; letterbox, inbox <skrzynia ~DIM:fn
oboje 257 both (a man and a woman)
z-|obo-|wiąza|-nie 3 commitment, obligation <zobowiązać ~NOM:vn
pułk|-ownik 17 colonel <pułk ~SFX:nik
szczebel 177 rung (of a ladder); level, rank
mił|-oś|-nik 17 enthusiast, fan, lover (of something) <miłość ~SFX:nik
Natalia 2 a woman’s name
po-|chwal|-ić 47 to praise; (się) to boast, to show off <chwalić =chwalić ~ASP:pf
Kongo 61 Congo
po-|mył|-ka 1 mistake; wrong number <pomylić ~NOM:ek
stypendium 52 scholarship, grant
tkwić 256 to be stuck, to stay; to lie (in: w)
błęd|-ny 6 wrong, mistaken <błąd ~ADJ:ny
skakać 839 to jump, to leap, to hop <skoczyć =skoczyć
egzemplarz 59 copy (of a book), specimen
rura 28 pipe, tube
obo-|wiąz|-ujący 21 in force, binding <obowiązywać ~PART:acy
piąt|-ka 1 a five (number, school mark); high five <piąty #|thing
monitor|-ować 12 to monitor <monitor ~VRB:ować
ze-|chcieć 494 to want, to be willing, to care to <chcieć =chcieć #done
żyła 114 vein
kciuk 16 thumb
Laura 28 a woman’s name
graf|-iczny 0 graphic, graphics- <grafika ~INTL:yczny
przy-|by|-cie 32 arrival <przybyć ~NOM:vn
poczt|-owy 0 postal, post (office, van) <poczta ~ADJ:owy
chować 7 to hide, to put away; to bury; (się) to hide =schować
konfederacja 2 confederation, confederacy
broda 105 beard; chin
muzułmań|-ski 11 Muslim <muzułmanin ~ADJ:ski
Kielce 175 Kielce (a city)
fotel 584 armchair, seat
s-|krzyż|-owa|-nie 3 crossroads, junction <skrzyżować ~NOM:vn
mechanika 22 mechanics
strateg|-iczny 0 strategic <strategia ~INTL:yczny
nie-|praw|-da 34 untruth, lie; (it is) not true <prawda ~ADJ:neg #not|right|(noun)
juan 66 yuan (the Chinese currency)
za-|szkodz|-ić 205 to harm, to damage, to be bad for <szkodzić =szkodzić ~ASP:pf
s-|kład|-ka 1 contribution, premium, membership fee <składać ~NOM:ek #together|put
w-|kurw|-iać 78 to piss off, to make furious (vulgar) <wkurwić =wkurwić ~ASP:ipf #||keep …ing
pysz|-ny 6 delicious; proud, haughty <pycha ~ADJ:ny
stado 283 herd, flock
dostrzec 303 to notice, to spot =dostrzegać
narracja 2 narration, narrative
pachnieć 739 to smell (of something), to smell nice
śmiert|-elny 6 fatal, deadly, mortal <śmierć ~ADJ:ny
part|-yjny 0 party, of a political party <partia ~INTL:yjny
twierdz|-enie 3 claim; theorem <twierdzić ~NOM:vn
fakt|-yczny 0 actual, real <fakt ~INTL:yczny
z-|lokalizować 10 to locate, to pinpoint <lokalizować =lokalizować ~ASP:pf
o-|rzecz|-enie 3 ruling; (grammar) predicate <orzec ~NOM:vn
amunicja 2 ammunition
za-|działać 99 to work, to take effect; to act <działać =działać ~ASP:pf
rud|-a 34 ore; a red-haired woman <rudy
po-|święc|-enie 3 sacrifice, dedication <poświęcić ~NOM:vn
cofnąć 90 to move or take back; (się) to step back <cofać =cofać
za-|koch|-any 0 in love (with: w) <zakochać ~PART:ny #lost in it|love
farba 5 paint, dye
prawd|-o-|podob|-ieństwo 15 probability, likelihood <prawdopodobny ~CMP:compound #|||-hood, -dom
Gabriel 97 Gabriel
za-|strzel|-ić 47 to shoot dead <strzelić #to death
lęk 13 fear, anxiety
zezwol|-enie 3 permit, licence <zezwolić ~NOM:vn
sięgnąć 326 to reach (for: po; up to: do) =sięgać
kar|-ać 627 to punish <kara =ukarać #|(verb)
śled|-czy 21 investigative; investigating officer <śledzić #|(adjective)
absolutny 0 absolute, complete
penis 147 penis
miś 692 teddy bear, bear
ulga 49 relief; discount, (tax) allowance
korupcja 2 corruption
u-|zależ|-n|-ić 39 to make dependent; (się) to get addicted <zależny =uzależniać ~VRB:ić #make
Kalifornia 2 California
strzel|-ec 423 marksman, shooter; goalscorer <strzelać ~SFX:agent
szczepi|-onka 1 vaccine <szczepić
ze-|staw|-ienie 3 list, comparison <zestawić ~NOM:vn
terror|-yzm 4 terrorism <terror ~INTL:ista
mafia 2 mafia
kreatyw|-ny 6 creative <kreować ~ADJ:ny
za-|dbać 33 to take care (of: o), to see to <dbać =dbać ~ASP:pf
kształc|-enie 3 education, training <kształcić ~NOM:vn
o-|pak|-owa|-nie 3 packaging, packet, wrapping <opakować ~NOM:vn
czas|-owy 0 temporary; time (as in time zone) <czas ~ADJ:owy
ślepy 0 blind
Henryk 187 a man’s name
o-|krąg|-ły 145 round <krąg #all around||…-ed
żeń|-ski 11 female, women’s; feminine <żona ~ADJ:ski #woman
na-|rodz|-iny 84 birth <narodzić #||(noun)
program|-ować 87 to program <program =zaprogramować ~VRB:ować
patriot|-yczny 0 patriotic <patriota ~INTL:yczny
marn|-ować 12 to waste; (się) to go to waste <marny =zmarnować ~VRB:ować
ryż 62 rice
rozporządzenie 3 regulation, decree
seminarium 52 seminar; seminary (for priests)
Monika 22 a first name
zaawansowany 0 advanced
po-|dążać 18 to follow, to head (for), to proceed <podążyć =podążyć ~ASP:ipf #off|head for
elimin|-acja 2 elimination; qualifiers (in the plural) <eliminować ~INTL:cja
panika 22 panic
gorącz|-ka 1 fever, temperature; frenzy <gorący #|thing
puszczać 7 to let go, to release; to play (music) <puścić =puścić
pust|-ynia 169 desert <pusty ~SFX:place #empty|place
brutalny 6 brutal, violent
ład|-unek 23 load, cargo; (electric) charge <ładować ~NOM:ek
wściek|-ły 145 furious, mad; rabid <wściec #|…-ed
regul|-ować 12 to regulate, to adjust; to settle (a bill) <reguła =uregulować ~VRB:ować
groź|-ny 6 dangerous, threatening <groza ~ADJ:ny
dokument|-acja 2 documentation, records <dokumentować ~INTL:cja
ubogi 477 poor
puszka 1 tin, can
solidny 6 solid, sturdy; reliable
u-|sta|-l|-ać 7 to set, to agree on; to establish <ustalić =ustalić ~ASP:ipf #|||keep …ing
karabin 4 rifle, gun
po-|bliski 11 nearby, neighbouring <bliski #by
mądr|-ość 9 wisdom <mądry ~SFX:osc
funt 215 pound (money or weight)
model|-ka 1 model (a woman) <model ~SFX:fem
o-|cal|-ić 47 to save, rescue <cały =ocalać ~VRB:ić #make
komedia 2 comedy
atrakcja 2 attraction
dokona|-nie 3 accomplishment <dokonać ~NOM:vn
rower|-owy 0 bicycle, cycling <rower ~ADJ:owy
homo|seksual|-izm 4 homosexuality <homoseksualny
Częstochowa 5 Częstochowa (a city in Poland)
asyst|-ent 44 assistant <asystować #|one who
Mars 66 Mars
po-|ran|-ek 431 morning <ranek #(faded)
podejrz|-enie 3 suspicion <podejrzeć ~NOM:vn
pomoc|-ny 0 helpful <pomoc ~ADJ:ny
sekret 8 secret
Tokio 36 Tokyo
pozór 74 (false) appearance; (na pozór) seemingly
dostrzegać 7 to notice, to see <dostrzec =dostrzec
Kamil 101 Kamil
częstotliw|-ość 9 frequency <częsty ~SFX:osc
od-|not|-ować 10 to note, to record <notować =odnotowywać #(faded)
dyplom 4 diploma, degree certificate
kropka 1 dot, spot; full stop
rytm 4 rhythm
woj|-ownik 17 warrior <wojować ~SFX:nik
do-|cen|-ić 96 to appreciate, to value <cenić =doceniać #as far as
demonstr|-acja 2 demonstration, protest <demonstrować ~INTL:cja
nerw|-owy 0 nervous, tense <nerw ~ADJ:owy
architekt 44 architect
u-|spoko|-ić 165 to calm (down); (się) to calm down <spokój =uspokajać #make||(verb)
koncern 4 large corporation, group
namiot 8 tent
anonim|-owy 0 anonymous <anonim ~ADJ:owy #anonymous person
wątroba 191 liver
horror 26 horror film, horror
traktat 8 treaty; treatise
giełda 34 stock exchange
o-|strzegać 7 to warn (of: przed) <ostrzec =ostrzec ~ASP:ipf
prze-|prosić 98 to apologise, to say sorry <prosić =przepraszać #(faded)
po-|cał|-unek 23 kiss <pocałować ~NOM:ek
płat|-ek 19 petal, flake; (płatki) cereal <płat ~DIM:m
po-|w-|sta|-n|-iec 430 insurgent, fighter in an uprising <powstanie ~SFX:agent
zapobiec 981 to prevent =zapobiegać
surow|-iec 143 raw material <surowy #|thing
fotka 1 photo, snap <fotografia
nie-|z-|god|-ny 0 inconsistent, at odds (with: z) <zgodny ~ADJ:neg
uderzać 7 to hit, to strike; (się) to bang oneself, to bump (against: o, w) <uderzyć =uderzyć
gałąź 585 branch, bough
od-|dech 720 breath, breathing <oddychać ~NOM:zero
plec|-ak 16 rucksack, backpack <plecy #|thing
komisarz 35 commissioner; police inspector
porucznik 17 lieutenant
terytori|-alny 0 territorial <terytorium ~INTL:alny
nie-|cały 48 less than, not quite (a whole) <cały ~ADJ:neg
wołać 7 to call, to shout =zawołać
ciężar 26 weight, load, burden <ciężki
o-|minąć 139 to go round, to avoid; to miss, to skip <minąć =omijać #around
dwanaście 393 twelve
ode-|zwać 301 (się) to speak up; to get in touch <zwać =odzywać #back
form|-alny 6 formal, official <forma ~INTL:alny
po-|woł|-ywać 68 to appoint, to set up; (się) to refer (to: na) <powołać =powołać ~ASP:ipf
sponsor 29 sponsor
testament 8 will (the document), testament
australij|-ski 11 Australian <Australia ~ADJ:ski
s-|chować 33 to hide, to put away; (się) to hide <chować =chować ~ASP:pf
błoto 133 mud
za-|gini|-ony 45 missing, lost <zaginąć ~PART:ny
Waszyngton 4 Washington
przerażać 104 to terrify, to scare, to horrify; (się) to be terrified <przerazić =przerazić
karmić 159 to feed; to breastfeed =nakarmić
bocz|-ny 0 side (as in side street) <bok ~ADJ:ny
oszukać 33 to cheat, to deceive, to trick =oszukiwać
o-|garniać 18 to overcome, to seize; to grasp, to sort out; (się) to pull oneself together, to tidy oneself up (informal) <ogarnąć =ogarnąć ~ASP:ipf #all around|gather
prób|-ka 1 sample, specimen <próba ~DIM:fn #test
na-|past|-nik 17 attacker; striker, forward (in sport) <napaść ~SFX:nik
proboszcz 97 parish priest
inwestować 12 to invest =zainwestować
natychmiast|-owy 0 immediate, instant <natychmiast ~ADJ:owy
wz-|rastać 18 to grow, to increase, to rise <wzrosnąć =wzrosnąć ~ASP:ipf
wy-|szuk|-iwać 109 to search for, to look up <wyszukać =wyszukać ~ASP:ipf
hodow|-la 2 breeding, rearing, growing <hodować #|(noun)
Indiana 5 Indiana (a US state)
Radom 275 Radom (a city in Poland)
sprzecz|-ny 6 contradictory, contrary (to: z) <sprzeczać ~ADJ:ny #contradict
na-|pęd 30 drive, propulsion <napędzać ~NOM:zero
mrocz|-ny 6 dark, gloomy <mrok ~ADJ:ny
starczyć 82 to be enough, to last =starczać
dzien|-nik|-ar|-stwo 15 journalism <dziennikarz ~SFX:stwo
cienki 534 thin, fine; weak
pierdoła 335 (rude) useless person; (rude) trifle
charytatywny 0 charity, charitable
mebel 177 piece of furniture
mechan|-iczny 0 mechanical <mechanika ~INTL:yczny
małpa 5 monkey, ape; at sign (@)
pomarańcz|-owy 0 orange (colour, juice) <pomarańcza ~ADJ:owy
milczeć 135 to be silent, say nothing
zasnąć 276 to fall asleep =zasypiać
Hanna 5 a first name
automat|-yczny 0 automatic <automat ~INTL:yczny #automatic machine
wiel|-o-|let|-ni 56 long-standing, of many years <wiele ~CMP:compound #many||years
s-|po-|żyw|-czy 21 food, grocery <spożywać #|||(adjective)
ogóln|-o-|pol|-ski 11 nationwide, all-Poland <polski ~CMP:compound #general||Poland
ciekaw|-ość 9 curiosity <ciekawy ~SFX:osc #curious
zagadka 1 riddle, puzzle, mystery
śpiew 4 singing, song <śpiewać
oszuk|-iwać 109 to cheat, to deceive, to trick <oszukać =oszukać ~ASP:ipf
parada 34 parade
komora 200 chamber
przy-|bywać 18 to arrive, to come; to increase <przybyć =przybyć ~ASP:ipf
odległy 145 distant, remote
uraz 4 injury, trauma <urazić
sankcja 2 sanction, penalty
pedał 37 pedal; (very offensive) a gay man
u-|pewn|-ić 328 to assure; (się) to make sure <pewny =upewniać ~VRB:ić #make
podłoże 447 ground, base; substrate; underlying cause
trud 30 effort, toil, hardship
monitor 51 monitor, screen
bariera 28 barrier
łącz|-ny 0 total, combined, joint <łączyć ~ADJ:ny
Barbara 28 a first name
wariant 8 variant, option
incydent 8 incident
pod-|sumow|-ywać 195 to sum up, to summarise <podsumować =podsumować ~ASP:ipf
różn|-o-|rod|-ny 6 diverse, varied <różny ~CMP:compound #different||kind
karma 5 animal feed, pet food; karma
plastycz|-ny 0 of visual art; malleable; plastic (surgery) <plastyka ~ADJ:ny
wz-|moc|-n|-ienie 3 reinforcement <wzmocnić ~NOM:vn
średn|-ica 24 diameter <średni #middle|thing
od-|różn|-ić 328 to distinguish, to tell apart <różnić =odróżniać #away
wrocław|-ski 11 of Wrocław <Wrocław ~ADJ:ski
głąb 592 depth, interior
kat 633 executioner, torturer
krem 4 cream (for the skin or in cakes)
zeszyt 8 exercise book, notebook
Kolumbia 2 Colombia
po-|ruszyć 14 to move; to raise (a subject); (się) to move, to move about <ruszyć =poruszać #done|move
szatan 871 Satan
inspektor 29 inspector
moderniz|-acja 2 modernisation <modernizować ~INTL:cja
wy-|eliminować 10 to eliminate, to get rid of <eliminować =eliminować ~ASP:pf
zdradzić 50 to betray; to cheat on; to reveal =zdradzać
dym 4 smoke
ciast|-ko 57 (small) cake, pastry, biscuit <ciasto ~DIM:fn
lampa 5 lamp, light
reżim 4 regime
o-|chron|-ny 0 protective <ochrona ~ADJ:ny
schemat 8 diagram, outline, pattern
bez-|nadziej|-ny 0 hopeless, awful <nadzieja ~ADJ:ny
kwatera 28 lodgings, quarters
otwór 74 opening, hole <otworzyć
terror|-yst|-yczny 0 terrorist-, of terrorism <terrorysta ~INTL:yczny
bal 62 ball (a formal dance)
rycerz 35 knight
ryzyk|-ować 106 to risk, to take a risk <ryzyko =zaryzykować ~VRB:ować
kamien|-ny 0 stone-, stony <kamień ~ADJ:ny
po-|miar 26 measurement <mierzyć ~NOM:zero #done
półtora 790 one and a half <pół
demon 66 demon
prze-|mów|-ienie 3 speech <przemówić ~NOM:vn
Magdalena 5 a woman’s name
miss 309 beauty queen, Miss (as in Miss World)
klęska 22 defeat, disaster
boj|-owy 0 combat, battle; ready to fight <bój ~ADJ:owy
po-|ran|-ny 0 morning (coffee, train) <poranek ~ADJ:ny
o-|bron|-ny 0 defensive, defence <obrona ~ADJ:ny
geo|-graf|-iczny 0 geographical <geografia ~INTL:yczny
ruina 5 ruin
są-|sied|-ni 56 neighbouring, next, adjacent <sąsiad #||(adjective)
Sebastian 58 a man’s name
przy-|należ|-n|-ość 9 belonging, membership, affiliation <przynależny ~SFX:osc
weryfik|-acja 2 verification, check <weryfikować ~INTL:cja
filozof 58 philosopher <filozofia
różn|-o-|rod|-n|-ość 9 diversity, variety <różnorodny ~SFX:osc
za-|instalować 10 to install <instalować =instalować ~ASP:pf
Chiń|-czyk 17 a Chinese man, a Chinese person <Chiny ~SFX:inhab
komunikac|-yjny 0 transport-, traffic-; communication- <komunikacja ~INTL:yjny
pseudonim 4 pseudonym, pen name, alias
przystojny 6 handsome, good-looking
właściw|-ość 9 property, characteristic, feature <właściwy ~SFX:osc #proper
kąp|-iel 251 bath, bathing <kąpać #|(noun)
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
po-|zew 788 lawsuit, writ <pozwać ~NOM:zero
bunt 8 rebellion, revolt, mutiny
ideał 37 ideal, perfect example
miód 69 honey; mead
ogon 64 tail
bab|-ka 1 grandmother; sponge cake; (informal) woman <baba ~DIM:fn
zwiedzać 7 to visit, to tour, to see the sights <zwiedzić =zwiedzić
u-|za-|sad|-n|-ienie 3 justification, grounds <uzasadnić ~NOM:vn
reszt|-ka 1 leftover, remnant, scrap <reszta ~DIM:fn
afryk|-ański 11 African <Afryka ~ADJ:ski
dal 251 the distance; (skok w dal) long jump
nie-|chęć 9 reluctance, dislike, aversion <chęć ~ADJ:neg
prze-|pros|-iny 84 apology, apologies <przeprosić #||(noun)
Krystyna 5 a woman’s name
rozwoj|-owy 0 developmental, development <rozwój ~ADJ:owy
wz-|moc|-n|-ić 39 to strengthen, to reinforce <mocny =wzmacniać ~VRB:ić #up
świe|-cki 11 secular, lay <świat ~ADJ:ski
promień 115 ray, beam; radius
klawiat|-ura 28 keyboard <klawisz #|-ure
przerazić 118 to terrify, to horrify; (się) to be horrified, to take fright =przerażać
kubek 19 mug, cup
ranga 49 rank, status, importance
aleja 185 avenue, tree-lined path
t|-amt|-ejszy 138 local, of that place <tam #||of …
krąż|-yć 121 to circle, circulate, go round <krąg #|(verb)
klasyfik|-acja 2 classification; ranking (in sport) <klasyfikować ~INTL:cja
art|-yst|-ka 1 artist, performer (a woman) <artysta ~SFX:fem
u-|zupełn|-iać 7 to complete, to supplement, to top up <uzupełnić =uzupełnić ~ASP:ipf #||keep …ing
Władysław 58 a man’s name
ob-|rad|-y 84 debates, proceedings <radzić #about|advise
identyfik|-acja 2 identification <identyfikować ~INTL:cja
Sofia 2 Sofia (the capital of Bulgaria)
szal|-eć 407 to go wild, to rage; to be mad (about: za) <szał =oszaleć #|(verb)
ikona 5 icon
o-|późn|-ienie 3 delay <opóźnić ~NOM:vn
u-|względn|-ić 39 to take into account, to allow for <wzgląd =uwzględniać #(faded)||(verb)
wyznaw|-ca 43 believer, follower <wyznawać ~SFX:agent #profess
do-|pasować 10 to fit, to match, to adjust <pasować =dopasowywać #to fit
szwedz|-ki 11 Swedish <Szwed ~ADJ:ski
dramat|-yczny 6 dramatic <dramat ~INTL:yczny
staż 85 internship, placement; length of service
Włoch 297 Italian (a man)
praw|-o-|sław|-ny 0 Orthodox (Christian) <prawosławie ~ADJ:ny
tolerować 12 to tolerate, to put up with
u-|trudn|-iać 7 to make difficult, to hinder <utrudnić =utrudnić ~ASP:ipf #||keep …ing
prze-|targ 13 tender (call for bids), auction <targować #(faded)|bargaining
spisek 23 conspiracy, plot
strumień 115 stream
lesbijka 1 lesbian
kapłan 53 priest
Afganistan 4 Afghanistan
okrutny 6 cruel
potomek 76 descendant
guma 5 rubber; chewing gum
z-|różn|-ic|-ować 10 to differentiate, to diversify <różnicować =różnicować ~ASP:pf
trzydzieści 380 thirty
z-|likwidować 10 to close down, to abolish, to get rid of <likwidować =likwidować ~ASP:pf
rat|-unk|-owy 0 rescue, emergency <ratunek ~ADJ:owy
analiz|-ować 12 to analyse <analiza =przeanalizować ~VRB:ować
awaria 2 breakdown, failure, outage
wiary|god|-ny 6 credible, reliable <wiara ~CMP:compound #of faith|worthy
romans 186 love affair; romance (novel)
po-|święc|-ać 7 to devote, to sacrifice; to consecrate; (się) to devote oneself (to: DAT); to sacrifice oneself <poświęcić =poświęcić ~ASP:ipf #||keep …ing
etyka 22 ethics
Wietnam 4 Vietnam
łuk 13 bow (weapon); arch, arc, curve
wiza 5 visa
wóz 201 cart, wagon; car
baz|-ować 46 to be based (on: na), to rely (on: na) <baza ~VRB:ować
refleksja 2 reflection, thought
politechnika 22 technical university
not|-ować 12 to note down, take notes; to record <nota =zanotować ~VRB:ować
u-|śmiechać 18 (się) to smile <uśmiechnąć =uśmiechnąć ~ASP:ipf
winda 34 lift (in a building)
towarzy|-ski 11 sociable, social; friendly (of a match) <towarzysz ~ADJ:ski
zbędny 0 unnecessary, superfluous
klasztor 26 monastery, convent
wkurzać 18 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) <wkurzyć =wkurzyć
cioc|-ia 537 aunt, auntie <ciotka #|(noun)
efekt|-ywny 6 effective, efficient <efekt ~ADJ:ny
reportaż 85 feature, report, documentary
sonda 34 probe; quick opinion poll
bandyta 100 bandit, thug
kłót|-nia 31 quarrel, argument <kłócić #|(noun)
u-|śmiech|-nąć 350 (się) to smile <śmiech =uśmiechać #(faded)||(verb)
dzien|-nik|-ar|-ka 1 journalist (a woman) <dziennikarz ~SFX:fem
biur|-ko 57 desk <biuro ~DIM:fn
chata 20 cottage, hut; (slang) home
kontrowersja 2 controversy
podziękowa|-nie 3 thanks <podziękować ~NOM:vn
trup 66 corpse, dead body
ciuch 170 (informal) garment; (plural) clothes
za-|sila|-nie 3 power supply <zasilać ~NOM:vn
kredyt|-owy 0 credit, loan <kredyt ~ADJ:owy
hajs 4 cash, dough (informal)
łaciń|-ski 11 Latin <łacina ~ADJ:ski
kretyn 53 idiot, moron (an insult)
wy-|różn|-ienie 3 distinction, award <wyróżnić ~NOM:vn
dysponować 12 to have at one’s disposal
poduszka 1 pillow, cushion
specjal|-izować 474 (się) to specialise (in: w) <specjalny =wyspecjalizować ~VRB:ować
krew|-ny 0 relative, relation <krew ~ADJ:ny
wymóg 204 requirement <wymagać
strasz|-yć 71 to frighten, to scare; to haunt <strach =przestraszyć #|(verb)
zazdrośc|-ić 988 to envy, to be jealous of <zazdrość =pozazdrościć #|(verb)
zgon 4 death (official)
wy-|kląć 347 to curse, to disown <kląć =wyklinać #out
trenować 12 to train, to practise; to coach =wytrenować
genet|-ycz|-ny 0 genetic <genetyka ~ADJ:ny
plus 64 plus; advantage
wy-|ruszyć 274 to set off, to set out <ruszyć =wyruszać #out
wy-|chow|-ywać 68 to bring up, to raise; (się) to grow up, to be brought up <wychować =wychować ~ASP:ipf #to the end|rear
mikrofon 4 microphone
dyplomat|-yczny 0 diplomatic <dyplomacja ~INTL:yczny
pióro 216 feather; fountain pen
owca 737 sheep
byt 8 existence, being; livelihood <być
lord 194 lord
nacjonal|-ista 42 nationalist <nacjonalizm ~INTL:ista
certyfikat 8 certificate
po-|traktować 10 to treat <traktować =traktować ~ASP:pf
szkl|-an|-ka 1 glass (for drinks), glassful <szklany #||thing
po-|jedyn|-ek 23 duel; head-to-head contest <jeden #one by one||thing
przykry 295 unpleasant, upsetting, sad
zakaż|-enie 3 infection <zakazić ~NOM:vn
za-|miesza|-nie 3 confusion, commotion <zamieszać ~NOM:vn
mił|-os|-ny 152 love, romantic <miłość ~ADJ:ny
troll 899 troll
opiek|-ować 129 (się) to look after, to take care of <opieka =zaopiekować ~VRB:ować
Chile 36 Chile
prze-|wod|-nicz|-yć 121 to chair, to preside over <przewodnik #|||(verb)
tk|-anka 1 tissue (in the body) <tkać ~NOM:ek
wy-|kształc|-ony 45 educated <wykształcić ~PART:ny
inwazja 2 invasion
u-|jawn|-iać 7 to reveal, to disclose; (się) to come to light, to show itself <ujawnić =ujawnić ~ASP:ipf #||keep …ing
pod-|wyż|-sz|-yć 765 to raise, to increase; (się) to rise, to go up <wyższy =podwyższać ~VRB:ić #up|high
Bułgaria 2 Bulgaria
mater|-ialny 0 material, financial <materia ~INTL:alny
formularz 59 form (to fill in)
smoleńsk|-i 11 of Smolensk (often of the 2010 air crash) <Smoleńsk
milcz|-enie 3 silence <milczeć ~NOM:vn
jaskinia 169 cave
obsesja 2 obsession
od-|puścić 79 to let go, to give up; to forgive (sins) <puścić =odpuszczać #off
przy-|puszczać 327 to suppose, to presume <przypuścić =przypuścić ~ASP:ipf
banan 148 banana
ster|-ować 12 to steer, to control <ster ~VRB:ować
za-|graż|-ać 18 to threaten, to endanger <zagrozić =zagrozić ~ASP:ipf #||keep …ing
dąb 553 oak
kore|-ański 11 Korean <Korea ~ADJ:ski
wy-|rwać 130 to pull out, to tear out, to snatch <rwać =wyrywać #out
orkiestra 28 orchestra, band
psuć 218 to break, to spoil; (się) to break down =zepsuć
manga 49 manga (Japanese comics)
s-|koment|-ować 10 to comment on <komentować =komentować ~ASP:pf
zegar 51 clock
mord|-ować 12 to murder <mord =zamordować ~VRB:ować
doświadczyć 14 to experience, to undergo =doświadczać
o-|świat|-a 20 education (as a public system) <oświecić ~NOM:zero
jedyn|-ka 1 number one; the lowest school mark <jeden #|thing
Chorwacja 2 Croatia
siat|-ka 1 net; carrier bag <sieć ~DIM:fn #net
żyw|-ić 159 to feed, to nourish; to harbour (a feeling); (się) to feed, to live (on: INS) <żywy =wyżywić ~VRB:ić
cela 80 cell (of a prison, a monastery)
rodzimy 0 native, home-grown, domestic
łam 4 column (na łamach: in the pages of) <łamać
oszus|-two 15 fraud, deception, cheating <oszust ~SFX:stwo
emitować 12 to emit; to broadcast; to issue (shares) =wyemitować
nastolat|-ka 1 teenager (a girl) <nastolatek ~SFX:fem
cyrk 13 circus
rozsądek 23 common sense, reason
srebro 158 silver (the metal)
straż|-ak 17 firefighter <straż ~SFX:agent
zwyciężyć 14 to win, to triumph, to defeat =zwyciężać
opad 30 rainfall, snowfall, precipitation <opadać
Alan 58 a man’s name
ustrój 94 (political) system
ironia 2 irony
zagłada 34 annihilation, extermination; the Holocaust
o-|skarż|-ać 7 to accuse (of: o), to charge <oskarżyć =oskarżyć ~ASP:ipf #||keep …ing
bud|-ownictwo 15 construction (the industry), building <budować ~SFX:stwo
ob-|razić 118 to offend; (się) to take offence (at: na) <razić =obrażać #(faded)|strike
kanapa 5 sofa, couch
czwór|-ka 1 four, number four; group of four <cztery #|thing
ulot|-ka 1 leaflet, flyer <ulotny #|thing
Praga 49 Prague; also a district of Warsaw
zysk|-iwać 278 to gain, to win; to profit <zyskać =zyskać ~ASP:ipf
litość 9 pity, mercy
luka 22 gap
do-|wiad|-ywać 173 (się) to find out, to learn; to enquire <dowiedzieć =dowiedzieć ~ASP:ipf
cios 4 blow, punch
propagować 12 to promote, to spread, to popularise =rozpropagować
litr 51 litre
mix 693 mix, mixture
po-|kry|-cie 32 cover, coating <pokryć ~NOM:vn
za-|potrzebowa|-nie 3 demand, need <potrzebować ~NOM:vn #in advance
miesz|-anka 1 mixture, blend <mieszać ~NOM:ek
z-|identyfikować 10 to identify <identyfikować =identyfikować ~ASP:pf
po-|rad|-nik 16 guide, handbook <porada ~SFX:nik
wanna 198 bath, bathtub
do-|rob|-ek 23 achievements, (life’s) work; possessions <dorobić ~NOM:ek #as far as
ładować 12 to load; to charge (a battery); (się) to be charging (of a battery); to be loading (of a page) =naładować
mentaln|-ość 9 mentality, mindset <mentalny ~SFX:osc
azjaty|-cki 11 Asian <Azja ~ADJ:ski
Pekin 4 Beijing
z-|łama|-nie 3 fracture, break <złamać ~NOM:vn
słodycz 72 sweetness; (in the plural) sweets <słodki
cywil 377 civilian
mundur 26 uniform (military, police)
kup|-no 15 purchase <kupić #|(noun)
podob|-ieństwo 15 similarity, resemblance <podobny ~SFX:stwo
o-|skarż|-yć 14 to accuse (of: o), to charge <skarżyć =oskarżać #against
prze-|myśl|-enie 3 reflection, thought <przemyśleć ~NOM:vn
Leszek 76 a man’s name
administr|-ator 29 administrator, manager <administrować #|one who
płaszcz 59 coat, overcoat, cloak
krw|-awy 40 bloody <krew #|full of …
ląd|-owa|-nie 3 landing <lądować ~NOM:vn
ran|-ek 19 morning, early morning <rano #|thing
prze-|piękny 0 gorgeous, very beautiful <piękny #very
średni|-o-|wiecz|-e 92 the Middle Ages <wiek ~CMP:compound #middle||age
test|-ować 12 to test <test =przetestować ~VRB:ować
dwoje 257 two (children, or a man and a woman)
Miami 36 Miami
pak|-ować 12 to pack, to wrap; (się) to pack one’s things; to get oneself (into: w) <paka =spakować ~VRB:ować
stabilny 6 stable, steady
symbol|-iczny 0 symbolic, token <symbol ~INTL:yczny
wzmianka 1 mention, reference
stal|-owy 0 steel, made of steel <stal ~ADJ:owy
psychiatr|-a 464 psychiatrist <psychiatria
węzeł 927 knot; junction
laureat 44 prizewinner, laureate
wykon|-awczy 21 executive <wykonać #|(adjective)
podlas|-ki 11 of Podlasie (a region in the north-east) <Podlasie ~ADJ:ski
Marian 58 a man’s name
set 833 set (in tennis, volleyball)
u-|sił|-ować 129 to try, to attempt <siła ~VRB:ować #(faded)
kombin|-acja 2 combination <kombinować ~INTL:cja #combine
przy-|cisk 13 button, push-button <przycisnąć ~NOM:zero
dymisja 2 resignation, dismissal (from office)
łagodny 6 gentle, mild, soft
biedronka 1 ladybird; (Biedronka) a supermarket chain
kier|-owni|-ctwo 15 management, leadership <kierownik ~SFX:stwo
małopols|-ki 11 of Lesser Poland (the Kraków region) <Małopolska ~ADJ:ski
wes-|przeć 922 to support, to help <przeć =wspierać #up
rezerwa 5 reserve; reservation (coolness)
szaf|-ka 1 cupboard, cabinet, locker <szafa ~DIM:fn
z-|gub|-ić 41 to lose; (się) to get lost, to lose one’s way <gubić =gubić #done
liberał 167 liberal (a person)
ulicz|-ny 0 street- <ulica ~ADJ:ny
miłosierdzie 67 mercy, compassion
wymag|-ający 21 demanding <wymagać ~PART:acy
ekonom|-ista 42 economist <ekonomia ~INTL:ista
patrol 55 patrol
farma 5 farm
poza-|rząd|-owy 0 non-governmental <rządowy ~ADJ:owy #outside
ucz|-ony 441 scholar, scientist <uczyć ~PART:ny
olimpiada 34 Olympics; (school) subject competition
kosmetyk 13 cosmetic, beauty product
śmigł|-owiec 143 helicopter <śmigło
cebula 80 onion
śmiesz|-yć 265 to amuse, to make (someone) laugh <śmiech =rozśmieszyć #|(verb)
ode-|rwać 130 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <rwać =odrywać #off
wy-|słuchać 33 to listen to, to hear out <słuchać =wysłuchiwać #to the end
naft|-owy 0 oil, petroleum <nafta ~ADJ:owy #petroleum
jądr|-owy 0 nuclear <jądro ~ADJ:owy
na-|być 202 to acquire, purchase (formal) <być =nabywać #(faded)
o-|znacz|-enie 3 marking, label <oznaczyć ~NOM:vn
kapelusz 59 hat (with a brim)
budżet|-owy 0 budget (as in budget cuts) <budżet ~ADJ:owy
kola 2 cola
współ-|czuć 218 to feel sorry for, to sympathise with <czuć #together
żołądek 19 stomach
egip|-ski 11 Egyptian <Egipt ~ADJ:ski
za-|plecz|-e 92 back room; facilities; backing, support <plecy #behind
gleba 5 soil
kurier 29 courier
ob-|raż|-enie 3 injury <obrazić ~NOM:vn #(faded)|strike
obc|-o-|kraj|-owiec 124 foreigner <obcy ~CMP:compound #foreign||country
eksploat|-acja 2 use, operation (of machines); exploitation <eksploatować ~INTL:cja
goły 48 naked, bare
Watykan 4 the Vatican
z-|gwałcić 70 to rape <gwałcić =gwałcić ~ASP:pf
gwiazd|-ka 1 little star, asterisk; Christmas <gwiazda ~DIM:fn
druk|-ować 12 to print <druk =wydrukować ~VRB:ować
bydło 113 cattle; (insulting) rabble
z-|jednocz|-enie 3 unification <zjednoczyć ~NOM:vn
kilogram 64 kilogram <gram
błogosławić 159 to bless =pobłogosławić
osłon|-a 5 cover, shield, protection <osłonić
nie-|dziel|-ny 0 Sunday (as in Sunday lunch) <niedziela ~ADJ:ny
gdańsk|-i 11 of Gdańsk <Gdańsk
fantazja 2 fantasy, imagination; flair
opera 28 opera; opera house
chrzest 528 baptism, christening
cudzy 21 someone else’s, other people’s
taktyka 22 tactics
anim|-acja 2 animation <animować ~INTL:cja
druk 13 print, printing; printed form
kabel 177 cable
ambicja 2 ambition
nie-|szczęście 32 misfortune, unhappiness <szczęście ~ADJ:neg
za-|bud|-owa 95 buildings, development; built-in units <zabudować #||(noun)
prognoza 5 forecast, prediction
konsola 80 games console; control panel
Gruzja 2 Georgia (the country)
od-|po-|czyn|-ek 23 rest <odpocząć ~NOM:ek #(faded)|(faded)|rest
hobby 36 hobby
Brytyj|-czyk 17 a Briton, a British man <Brytania ~SFX:inhab
prestiż|-owy 0 prestigious <prestiż ~ADJ:owy
przy-|stosować 10 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <stosować =przystosowywać #to|fit
manifest|-acja 2 demonstration, rally <manifestować ~INTL:cja
po-|dwór|-ko 57 yard, courtyard <podwórze ~DIM:fn
tort 8 layer cake, birthday cake
naz|-ista 42 Nazi <nazizm ~INTL:ista
twór|-czy 21 creative <twórca #|(adjective)
jasn|-ość 9 brightness, clarity <jasny ~SFX:osc
konsult|-acja 2 consultation <konsultować ~INTL:cja
męczen|-nik 17 martyr <męczyć ~SFX:nik
u-|świadom|-ić 41 to make aware; (sobie) to realise <świadomy =uświadamiać ~VRB:ić #make
dyktat|-ura 28 dictatorship <dyktator #|-ure
gwałt|-owny 6 violent, sudden, abrupt <gwałt ~ADJ:ny #violence
za-|chorować 81 to fall ill (with: na) <chorować =chorować #starting
absurd 30 absurdity, nonsense
od-|mow|-a 95 refusal <odmówić ~NOM:zero
szacować 12 to estimate, to value =oszacować
prawidłowy 40 correct, proper
obserw|-ator 29 observer <obserwować #|one who
u-|względn|-iać 7 to take into account, to allow for <uwzględnić =uwzględnić ~ASP:ipf #||keep …ing
Wenezuela 2 Venezuela
beka 22 (slang) a laugh, something hilarious
sojusz|-nik 17 ally <sojusz ~SFX:nik
tłuszcz 62 fat, grease <tłusty
gol|-ić 312 to shave <goły =ogolić ~VRB:ić
pułapka 1 trap, snare
wyzwol|-enie 3 liberation <wyzwolić ~NOM:vn
za-|wdzięcz|-ać 91 to owe (something to someone) <wdzięczny #(faded)|thanks|(verb)
patriota 100 patriot
po-|zdrow|-ienie 3 greeting, regards <pozdrowić ~NOM:vn
żaba 5 frog
narc|-iar|-ski 11 ski, skiing <narciarz ~ADJ:ski
kawał 37 large piece; joke
Emma 5 a woman’s name
rajd 30 rally; group hike, trek; raid
po-|wiad|-om|-ienie 3 notification <powiadomić ~NOM:vn
kier|-ownica 24 steering wheel; handlebars <kierować #|thing
gmin|-ny 0 commune-, municipal <gmina ~ADJ:ny
świt 8 dawn, daybreak
deputowany 168 deputy, member of parliament (abroad)
cesarz 35 emperor
komend|-ant 44 commander, chief (of police) <komenda #|one who
disco 36 disco (the music)
zoo 36 zoo
osiedlać 18 (się) to settle <osiedlić =osiedlić
spierdalać 27 (spierdalaj!) fuck off! (vulgar)
holender|-ski 11 Dutch <Holender ~ADJ:ski
s-|króc|-ić 70 to shorten, to cut short <krótki =skracać ~VRB:ić #make
rzec 821 to say (literary)
po-|minąć 139 to leave out, to omit, to pass over <minąć =pomijać #over
generować 12 to generate, to produce =wygenerować
kura 28 hen
do-|wódz|-two 15 command; headquarters <dowódca ~SFX:stwo
okolicz|-ny 0 local, nearby, neighbouring <okolica ~ADJ:ny
nie-|wola 2 captivity <wola ~ADJ:neg
towar|-owy 0 goods-, freight-, trade- <towar ~ADJ:owy
dyspozy|-cja 2 disposal (as in at your disposal); order <dysponować ~INTL:cja
nerka 1 kidney; bumbag
automat 8 vending machine, automatic machine
taksówka 1 taxi
kora 28 bark (of a tree); cortex
członkow|-ski 11 member (as in member state) <członek ~ADJ:ski
mont|-aż 85 assembly, fitting; (film) editing <montować #|-age
kres 4 end, limit
Palestyna 5 Palestine
po-|da|-t|-nik 17 taxpayer <podatek ~SFX:nik
nie-|pokój 706 anxiety, concern; unrest <pokój ~ADJ:neg #not|peace
naczel|-nik 17 head, chief (of an office) <naczelny ~SFX:nik
Turek 905 Turk <Turcja
piosen|-k|-ar|-ka 1 singer (a woman) <piosenkarz ~SFX:fem
po-|zyskać 33 to win over, to gain, to obtain <zyskać =pozyskiwać #done
awans|-ować 12 to be promoted; to promote <awans ~VRB:ować
satelita 830 satellite
motocykl 137 motorcycle, motorbike
innowac|-yjny 0 innovative <innowacja ~INTL:yjny
wydoby|-cie 32 extraction, mining <wydobyć ~NOM:vn
żelaz|-ny 1023 iron <żelazo ~ADJ:ny
debiut 8 debut
czc|-ić 547 to honour, to celebrate <cześć =uczcić #honour|(verb)
eksport 8 export, exports
android 498 android (robot); Android (phone system)
Helena 5 a woman’s name
przy-|rod|-niczy 21 nature, natural-science <przyroda #||(adjective)
kręg|-o-|słup 64 spine, backbone <słup ~CMP:compound #vertebra||pillar
sympatia 2 liking, fondness; sweetheart
motor 26 motorbike; motor, engine
czoł|-ówka 1 the leaders, top group; opening credits <czołowy #front
produkc|-yjny 0 production, manufacturing <produkcja ~INTL:yjny
pita 20 pitta bread
charakteryst|-yka 22 description, profile <charakter ~INTL:yka
luz 4 slack, play; relaxed manner
od-|woł|-ywać 68 to cancel, to dismiss; (się) to appeal, to refer <odwołać =odwołać ~ASP:ipf
wy-|świetl|-ać 7 to display, to show, to project; (się) to be displayed, to come up (on the screen) <wyświetlić =wyświetlić ~ASP:ipf #||keep …ing
Julian 58 a man’s name
wy-|skoczyć 108 to jump out, to pop out; to pop up <skoczyć =wyskakiwać #out
zwierzyć 108 (się) to confide (in somebody) =zwierzać
za-|przeczać 18 to deny; to contradict <zaprzeczyć =zaprzeczyć ~ASP:ipf
talerz 59 plate
kropla 316 drop (of liquid)
Bielsko 61 Bielsko (now part of Bielsko-Biała)
łącz|-n|-ość 9 communication, contact, link <łączny ~SFX:osc
szlachet|-ny 6 noble; precious (of metals, stones) <szlachta ~ADJ:ny
komerc|-yjny 0 commercial <komercja ~INTL:yjny
u-|tracić 70 to lose <tracić =tracić #away
skrzynia 169 chest, crate; gearbox
Peru 36 Peru
mysz 364 mouse
Budapeszt 8 Budapest
wy-|różn|-ić 39 to single out, to honour; (się) to stand out <różnić =wyróżniać #out
rezerwat 8 nature reserve; reservation
płci|-owy 0 sexual, sex, gender <płeć ~ADJ:owy
garść 9 handful; cupped hand
po-|traw|-a 5 dish (food) <trawić #(faded)|digest
naiwny 6 naive
u-|czc|-ić 439 to honour, to celebrate <czcić =czcić ~ASP:pf
przy-|wieźć 270 to bring (by car, train, plane) <wieźć =przywozić #arriving
fundament 8 foundation (of a building), basis
klan 4 clan
od-|rzuc|-enie 3 rejection <odrzucić ~NOM:vn
pech 222 bad luck
specj|-aln|-ość 9 speciality, specialism <specjalny ~SFX:osc
do-|puszczać 7 to allow, to admit; (się) to commit (a crime) <dopuścić =dopuścić ~ASP:ipf
rzek|-omy 0 alleged, supposed <rzec #|(adjective)
nasienie 701 seed; semen
garaż 85 garage
merytoryczny 0 substantive, concerning the content
miano 15 name, title (formal)
za-|gwarantować 10 to guarantee <gwarantować =gwarantować ~ASP:pf
poznań|-ski 11 of Poznań <Poznań ~ADJ:ski
postulat 8 demand, proposal
walizka 1 suitcase
ster|-owa|-nie 3 control <sterować ~NOM:vn
dowcip 4 joke; wit
stereotyp 4 stereotype
nie-|zależ|-n|-ość 9 independence <niezależny ~SFX:osc
budow|-la 2 building, structure <budować #|(noun)
sąd|-ownictwo 15 judiciary, the courts <sądowy ~SFX:stwo
gośc|-ić 602 to host, to entertain; to be a guest <gość =ugościć #|(verb)
tutej|-szy 138 local, from here <tutaj #|of …
nakład 30 print run; (plural) expenditure <nakładać
internauta 100 internet user <internet
wy-|starczać 104 to be enough, to suffice <wystarczyć =wystarczyć ~ASP:ipf
partner|-ski 11 partner, partnership; twin (town) <partner ~ADJ:ski
z-|orientować 10 to orientate; (się) to realise, to work out <orientować =orientować ~ASP:pf
za-|prze-|sta|-ć 489 to stop, to cease <przestać =zaprzestawać #done
choler|-ny 6 damn, bloody <cholera ~ADJ:ny
trumna 198 coffin
chór 26 choir, chorus
szkol|-eni|-owy 0 training- <szkolenie ~ADJ:owy
Szymon 58 a man’s name
po-|żar|-ny 0 fire (brigade, engine) <pożar ~ADJ:ny
Zyta 20 a woman’s name
fantasy 309 fantasy (as a genre)
beton 4 concrete
o-|świadcz|-yć 274 to declare; (się) to propose marriage (to) <świadczyć =oświadczać #all around
s-|twarzać 7 to create, to give rise to <stworzyć =stworzyć ~ASP:ipf
ujrzeć 912 to see, to catch sight of
sanktuarium 52 shrine, sanctuary
Angl|-ik 17 an Englishman <Anglia ~SFX:inhab
płonąć 755 to burn, to blaze, to be on fire =spłonąć
spocz|-ywać 78 to rest, to lie <spocząć =spocząć ~ASP:ipf
o-|bronić 96 to defend <bronić =bronić ~ASP:pf
skoczyć 108 to jump, to leap; to pop out (to a shop) =skakać
gór|-nicz|-y 21 mining-, miners’ <górnik
reputacja 2 reputation
wy-|świetl|-ić 442 to display, to show, to project; (się) to be displayed, to come up (on the screen) <światło =wyświetlać #out||(verb)
śn|-ić 256 to dream; (się) to appear in a dream <sen =przyśnić #dream|(verb)
zapłat|-a 20 payment <zapłacić
prowok|-acja 2 provocation; set-up, sting <prowokować ~INTL:cja
realia 323 realities, real conditions
nie-|obecn|-ość 9 absence <nieobecny ~SFX:osc
hołd 30 homage, tribute
u-|talent|-owany 0 talented, gifted <talent #(faded)
u-|staw|-ienie 3 setting <ustawić ~NOM:vn
market 8 supermarket, large store
za-|obserwować 10 to observe, to notice <obserwować =obserwować ~ASP:pf
ws-|pomagać 7 to support, to assist, to aid <wspomóc =wspomóc ~ASP:ipf
słoń 409 elephant
ilustr|-acja 2 illustration <ilustrować ~INTL:cja
smartfon 148 smartphone
nominować 87 to nominate
do-|nies|-ienie 3 report <donieść ~NOM:vn
kit 8 putty; rubbish, lies (informal)
wiek|-owy 0 age- (as in age group); very old <wiek ~ADJ:owy
inżynier|-ia 2 engineering <inżynier #|(noun)
innowacja 2 innovation
nudz|-ić 320 to bore; (się) to be bored <nuda =znudzić #|(verb)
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
Zakopane 977 Zakopane (a town in the Tatras)
na-|woł|-ywać 435 to call (for: do), urge <wołać ~ASP:ipf #onto
szczur 142 rat
przy-|pomn|-ienie 3 reminder <przypomnieć ~NOM:vn
hipokryzja 2 hypocrisy
współ-|czu|-cie 32 compassion, sympathy <współczuć ~NOM:vn
imponować 153 to impress =zaimponować
rozległy 145 extensive, vast, wide-ranging
Auschwitz 62 Auschwitz (the Nazi German camp)
za-|przeczyć 14 to deny; to contradict <przeczyć =zaprzeczać
wzorz|-ec 425 model, pattern, standard <wzór #|(noun)
opol|-ski 11 of Opole (a city and province) <Opole ~ADJ:ski
procent|-owy 0 percentage, in per cent <procent ~ADJ:owy
za-|wał 37 heart attack <zawalić ~NOM:zero
po-|sł|-anka 1 member of parliament (a woman) <poseł ~SFX:fem
rezyd|-encja 2 residence, mansion <rezydować ~INTL:cja
kijow|-ski 11 of Kyiv <Kijów ~ADJ:ski
wagon 4 (railway) carriage, wagon
gaz|-owy 0 gas-, gaseous <gaz ~ADJ:owy
po-|gonić 253 to chase off; to hurry (someone) along <gonić =poganiać
dystrykt 8 district
karet|-ka 1 ambulance <kareta ~DIM:fn
terror 26 terror
po-|z-|o-|sta|-ł|-ość 9 remnant, relic, residue <pozostały ~SFX:osc
w-|droż|-yć 14 to implement, to put into practice <droga =wdrażać #in||(verb)
matematycz|-ny 0 mathematical <matematyka ~ADJ:ny
syn|-ek 76 little son, sonny <syn ~DIM:m
detektyw 53 detective
oszczędzać 7 to save, to economise; to spare; (się) to take it easy, to spare oneself <oszczędzić =oszczędzić
zakon 4 religious order
ras|-ist|-owski 11 racist <rasista ~ADJ:ski
wy-|start|-ować 81 to start, to take off, to launch <startować =startować ~ASP:pf
Płock 16 Płock (a city in Poland)
semestr 26 semester, term
naz|-ist|-owski 11 Nazi <nazista ~ADJ:ski
pisowski 11 of PiS (the Law and Justice party)
trzęs|-ienie 3 shaking (trzęsienie ziemi: earthquake) <trząść ~NOM:vn
sanitarny 0 sanitary, health, hygiene
po-|rwa|-nie 3 kidnapping <porwać ~NOM:vn
margines 4 margin; fringe (of society)
fryzura 28 hairstyle, haircut
projekt|-ant 44 designer <projektować #design|one who
pienięż|-ny 0 financial, monetary, cash <pieniądz ~ADJ:ny
wy-|zywać 7 to challenge; to call names, to insult <wyzwać =wyzwać ~ASP:ipf
kontrol|-ny 0 control- (as in control group), checking <kontrola ~ADJ:ny
płat|-n|-ość 9 payment <płatny ~SFX:osc
u-|zysk|-iwać 109 to obtain, to get, to gain <uzyskać =uzyskać ~ASP:ipf
makaron 4 pasta
now|-o-|twór 74 tumour, cancer <twór ~CMP:compound #new||growth
stężenie 3 concentration (of a substance)
satysfakcja 2 satisfaction
o-|chron|-iarz 35 bodyguard, security guard <ochrona ~SFX:arz
w-|krocz|-yć 108 to enter, to march in, to step in <kroczyć =wkraczać #in
wnuk 942 grandson, grandchild
przy-|czyn|-iać 18 (się) to contribute (to: do) <przyczynić =przyczynić ~ASP:ipf #||keep …ing
angażować 12 to engage, to hire; (się) to get involved =zaangażować
militarny 0 military
szy|-dł|-o 113 awl (a pointed tool for making holes) <szyć #sew|tool
posterunek 23 police station; post (of a guard)
ambit|-ny 6 ambitious <ambicja ~ADJ:ny
kontuzja 2 injury (in sport)
za-|inwestować 10 to invest <inwestować =inwestować ~ASP:pf
absurd|-alny 6 absurd, ridiculous <absurd ~INTL:alny
petycja 2 petition
szan|-owny 0 respected; Dear (in formal letters) <szanować ~ADJ:ny
medium 52 medium (of communication); psychic
piechota 20 infantry
parametr 26 parameter
roz-|walić 47 to wreck, to smash, to knock down (informal); (się) to fall apart; to sprawl (informal) <walić =rozwalać #apart
swobod|-ny 6 free, unrestricted; relaxed, casual <swoboda ~ADJ:ny
plastik|-owy 0 plastic, made of plastic <plastik ~ADJ:owy
kaczka 1 duck
gotow|-ość 9 readiness, willingness <gotowy ~SFX:osc
bakteria 2 bacterium, (plural) bacteria
wkurzyć 14 to annoy, to wind up (informal); (się) to get annoyed, to get wound up (informal) =wkurzać
prze-|bud|-owa 95 rebuilding, reconstruction, conversion <przebudować #||(noun)
Gliwice 175 Gliwice (a city)
Petersburg 16 St Petersburg
urzęd|-owy 0 official <urząd ~ADJ:owy
zgadnąć 332 to guess =zgadywać
blizna 112 scar
do-|finans|-owa|-nie 3 subsidy, funding <dofinansować ~NOM:vn
biografia 2 biography
transform|-acja 2 transformation <transformować ~INTL:cja
saudyjski 11 Saudi, Saudi Arabian
feminist|-ka 1 feminist (a woman) <feminista ~SFX:fem
ewangelia 2 gospel
materia 2 matter, substance
emeryt|-alny 0 retirement-, pension- <emerytura ~INTL:alny
algorytm 4 algorithm
reporter 29 reporter
papier|-owy 0 paper, made of paper <papier ~ADJ:owy
za-|chęc|-ić 70 to encourage <chęć =zachęcać #starting||(verb)
pieprz 85 pepper (the spice)
wypierdalać 27 (wypierdalaj!) get the fuck out! (vulgar)
sarkazm 4 sarcasm
obszerny 6 extensive, spacious
urok 13 charm; spell
czuwać 18 to keep watch (over: nad), to stay awake
Arabia 2 Arabia
gęba 588 (informal) mouth, mug
srać 18 to shit (vulgar)
ciotka 1 aunt
jedn|-o-|lit|-y 63 uniform, homogeneous <jeden ~CMP:compound #one||cast
przestępcz|-ość 9 crime, crime rate <przestępczy ~SFX:osc
cel|-ny 6 accurate, apt; customs (as in customs duty) <cel ~ADJ:ny #target
ciekaw|-ić 533 to interest, to intrigue <ciekawy =zaciekawić ~VRB:ić #curious
żelazo 15 iron
zabytk|-owy 0 historic, antique <zabytek ~ADJ:owy
cyfra 28 digit, figure
Islandia 2 Iceland
teoret|-yczny 0 theoretical <teoria ~INTL:yczny
horyzont 8 horizon
czaszka 1 skull
Alicja 2 a woman’s name
toksyczny 0 toxic
odrębny 0 separate, distinct
za-|skak|-ujący 21 surprising <zaskakiwać ~PART:acy
Lwów 229 Lviv
wiary|god|-n|-ość 9 credibility, reliability <wiarygodny ~SFX:osc
helikopter 51 helicopter
dekor|-acja 2 decoration; (stage) scenery <dekorować ~INTL:cja
tłusty 107 fatty, greasy, fat
wrog|-i 221 hostile, enemy <wróg
nad-|u-|ży|-cie 32 abuse <nadużyć ~NOM:vn #too much|(faded)|use
futbol 55 football
pomoc|-nik 17 helper, assistant; midfielder <pomoc ~SFX:nik
pretekst 88 pretext, excuse
weteran 53 veteran
ciast|-eczko 57 biscuit, little cake; (web) cookie <ciastko ~DIM:fn
seks|-owny 6 sexy <seks ~ADJ:ny
jawić 408 (się) to appear (as)
perfumy 84 perfume
rezygnować 129 to give up, to resign (from: z) =zrezygnować
policzek 771 cheek; slap in the face
melodia 2 melody, tune
prostytutka 1 prostitute
bra|-ctwo 15 brotherhood, fraternity <brat ~SFX:stwo
galaktyka 22 galaxy
wiosen|-ny 0 spring- (as in spring flowers) <wiosna ~ADJ:ny
kandydat|-ura 28 candidacy, nomination <kandydat #|-ure
bud|-ka 1 booth, kiosk; nesting box <buda ~DIM:fn
sugest|-ia 2 suggestion, hint <sugerować #|(noun)
wy-|daj|-n|-ość 9 efficiency, productivity, yield <wydajny ~SFX:osc
pedagog|-iczny 0 pedagogical, teaching, educational <pedagogika ~INTL:yczny
Elżbieta 20 a woman’s name
pedofil 377 paedophile
wz-|mac|-n|-iać 7 to strengthen, to reinforce <wzmocnić =wzmocnić ~ASP:ipf #|||keep …ing
balkon 4 balcony
król|-ik 60 rabbit <król #|little
organ|-iczny 0 organic <organ ~INTL:yczny
wy-|walić 47 to chuck out; to sack; (się) to fall over <walić =wywalać #|dump, topple
za-|mieszczać 38 to publish, to post, to place <zamieścić =zamieścić ~ASP:ipf
moskiew|-ski 11 Moscow, of Moscow <Moskwa ~ADJ:ski
po-|trwać 119 to last, to take (time) <trwać =trwać ~ASP:pf
ziarno 384 grain, seed, bean
do-|kończ|-yć 14 to finish, to complete <kończyć =dokańczać #to the end
Patryk 187 a man’s name
maraton 4 marathon
Nina 5 a woman’s name
epidemia 2 epidemic
pająk 60 spider
zrozumia|-ły 128 understandable, clear <zrozumieć #|…-ed
duet 8 duet, duo
wy-|musić 98 to force, to extort <musieć =wymuszać #out
wiz|-ualny 0 visual <wizja ~INTL:alny
korpus 4 trunk (of the body); corps; corpus
grzywna 198 fine (penalty)
Hollywood 406 Hollywood
Węgier 925 Hungarian (a man)
pasmo 741 band, strand; (mountain) range; series
zalec|-enie 3 recommendation <zalecić ~NOM:vn
upał 37 heat, hot weather
o-|płacić 70 to pay, to pay for; (się) to pay off <płacić =opłacać #done
zarazić 118 to infect; (się) to catch (an illness) =zarażać
brąz 4 brown (the colour); bronze
grypa 5 flu, influenza
luź|-ny 6 loose; relaxed, casual <luz ~ADJ:ny
tortura 28 torture
koment|-ator 29 commentator <komentować #|one who
pol|-owy 0 field (hospital, uniform) <pole ~ADJ:owy
monitoring 13 CCTV, surveillance; monitoring
praw|-nicz|-y 21 legal, law (studies, firm) <prawnik #law
kostium 4 costume; swimsuit; woman’s suit
definiować 12 to define =zdefiniować
Agata 20 a woman’s name
adapt|-acja 2 adaptation; conversion (of a building) <adaptować ~INTL:cja
Japoń|-czyk 17 Japanese man <Japonia ~SFX:inhab
ołtarz 59 altar
u-|chwalić 47 to pass, to adopt (a law) <chwalić =uchwalać #settled|approve
węgl|-owy 0 coal, carbon <węgiel ~ADJ:owy
wolontariusz 35 volunteer
pis|-ar|-ka 1 writer (a woman) <pisarz ~SFX:fem
wy-|obraż|-enie 3 idea, notion <wyobrazić ~NOM:vn
suknia 867 gown, (long) dress
szyszka 1 cone (of a pine)
sieci|-owy 0 network, online <sieć ~ADJ:owy
czar 26 charm, spell; (plural) magic
racjonalny 6 rational, reasonable
mgła 296 fog, mist
plastik 13 plastic
rad|-os|-ny 150 joyful, cheerful, happy <radość ~ADJ:ny
oszust 736 cheat, fraudster, con man
bluza 5 sweatshirt, hoodie
na-|ruszać 7 to violate, breach; to disturb <naruszyć =naruszyć ~ASP:ipf #(faded)|touch, move
o-|burz|-enie 3 outrage, indignation <oburzyć ~NOM:vn
prze-|jaw 4 sign, manifestation, symptom <przejawiać ~NOM:zero
roszcz|-enie 3 claim <rościć ~NOM:vn
na-|głów|-ek 19 headline, heading <głowa #on||thing
pysk 16 muzzle, snout; mouth, face (rude)
współ-|czyn|-nik 16 coefficient, factor, rate <czynnik
owad 310 insect
chirurg 190 surgeon
klasyk 291 classic author; a classic (film, book)
pięćdziesiąt 227 fifty
rondo 283 roundabout; brim (of a hat)
przy-|mus|-owy 0 compulsory, forced <przymus ~ADJ:owy #to|have to
kabina 5 cabin, cubicle, booth
dzielny 6 brave, courageous
zdradzać 7 to betray; to cheat on; to reveal <zdradzić =zdradzić
eksplo|-zja 2 explosion <eksplodować ~INTL:cja
prze-|twarzać 7 to process, to convert <przetworzyć =przetworzyć ~ASP:ipf
szok|-ować 46 to shock <szok =zaszokować ~VRB:ować
błogosław|-ieństwo 15 blessing <błogosławić ~SFX:stwo
rytuał 37 ritual
nie-|u-|d|-any 0 unsuccessful, failed <udany ~ADJ:neg
o-|czyszcz|-ać 7 to clean, to purify; to clear (of blame) <oczyścić =oczyścić ~ASP:ipf #||keep …ing
cegła 296 brick
deklarować 12 to declare, to pledge =zadeklarować
mod|-ny 6 fashionable, trendy <moda ~ADJ:ny
umiarkowany 915 moderate, temperate <umiar
kocioł 642 boiler, cauldron
zdrój 94 spring, spa (in names: Busko-Zdrój)
opozyc|-yjny 0 opposition (party, politician) <opozycja ~INTL:yjny
śmiet|-nik 16 rubbish bin, dustbin; dump <śmieć ~SFX:nik
kwadrat|-owy 0 square <kwadrat ~ADJ:owy
młot 149 sledgehammer
wy-|klucz|-ać 7 to exclude, to rule out; (się) to rule each other out <wykluczyć =wykluczyć ~ASP:ipf #||keep …ing
walentynki 125 Valentine’s Day
uroczysty 107 solemn, ceremonial, festive
apartament 8 luxury flat; (hotel) suite
migr|-acja 2 migration <migrować ~INTL:cja
mini|-ony 45 past, last, bygone <minąć ~PART:ny
dziewica 24 virgin
wy-|twór|-nia 31 factory; film studio, record label <wytworzyć ~SFX:place
instruk|-tor 29 instructor <instruować #|one who
rebeli|-ant 44 rebel, insurgent <rebelia #|one who
kibel 177 toilet, bog (informal)
pan|-owa|-nie 3 reign, rule <panować ~NOM:vn #master
doln|-o-|ślą|-ski 11 Lower Silesian <śląski ~CMP:compound #lower||Silesia
z-|ran|-ić 96 to wound, to injure, to hurt <ranić =ranić ~ASP:pf
bonus 246 bonus
decyd|-ujący 21 decisive, crucial <decydować ~PART:acy
mnich 297 monk
na-|pędzać 7 to drive, power, propel <napędzić =napędzić ~ASP:ipf #|drive
zalecać 7 to recommend, to advise <zalecić =zalecić
ob-|ciąż|-enie 3 load, burden <obciążyć ~NOM:vn
Kazachstan 4 Kazakhstan
Tarnów 229 Tarnów (a city)
plama 5 stain, spot
gołąb 600 pigeon, dove
benzyna 5 petrol
u-|sytuować 10 to situate, to locate <sytuować =sytuować ~ASP:pf
komar 142 mosquito
brzm|-ienie 3 sound, tone; wording <brzmieć ~NOM:vn
za-|ufać 284 to trust, to put one’s trust in <ufać =ufać ~ASP:pf
wódz 944 chief, leader, commander
płyt|-ka 1 tile, small plate <płyta ~DIM:fn #slab
na-|lot 8 air raid, (police) raid; coating <lot
korekta 20 correction, adjustment; proofreading
nad-|mier|-ny 0 excessive <nadmiar ~ADJ:ny
dozwolić 304 to allow, to permit (mostly: dozwolony) =dozwalać
ciążyć 373 to weigh (on: na)
za-|jś|-cie 32 incident <zajść ~NOM:vn #(faded)
wy-|rosnąć 961 to grow, to grow up; to grow out (of: z) <rosnąć =wyrastać #out
pokon|-ywać 68 to defeat, to beat, to overcome <pokonać =pokonać ~ASP:ipf
igła 296 needle
Pakistan 4 Pakistan
zjadać 7 to eat, to eat up <zjeść =zjeść
za-|palić 47 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <palić =zapalać #starting|burn
za-|chwyc|-ony 45 delighted, thrilled <zachwycić ~PART:ny
dąż|-enie 3 striving, pursuit <dążyć ~NOM:vn
wampir 918 vampire
Czech 297 a Czech
elektronika 22 electronics
rob|-ot|-nicz|-y 21 workers’, working-class, labour <robotnik
spot 8 advert, (TV or radio) spot
czynsz 62 rent
do-|gadać 33 (się) to reach an agreement, to get on <gadać =dogadywać #as far as
arcy-|biskup 53 archbishop <biskup
kompania 2 company (of soldiers or friends)
sufit 8 ceiling
obojętny 6 indifferent; neutral
witamina 5 vitamin
s-|przeciw|-iać 18 (się) to oppose, to object to <sprzeciwić =sprzeciwić ~ASP:ipf #||keep …ing
o-|mijać 7 to go round, to avoid; to miss, to skip <ominąć =ominąć ~ASP:ipf
roz-|bud|-owa 95 extension, expansion, development <rozbudować #||(noun)
bestia 2 beast, monster
szerz|-yć 71 to spread, to propagate; (się) to spread (of a disease, a rumour) <szeroki ~VRB:ić
rozmaity 117 various, all sorts of
dam|-ski 11 women’s, ladies’ <dama ~ADJ:ski
frytka 1 chip, French fry
ras|-owy 0 racial; pedigree, purebred <rasa ~ADJ:owy
u-|zależ|-n|-ienie 3 addiction <uzależnić ~NOM:vn
po-|pyt 8 demand (for: na) <popytać ~NOM:zero
Sopot 8 Sopot (a seaside resort in Poland)
unikalny 0 unique
w-|puścić 79 to let in, to admit <puścić =wpuszczać #in
amator 29 amateur; lover, fan (of something)
frajer 29 sucker, mug (someone gullible)
nie-|równ|-ość 9 inequality; unevenness <nierówny ~SFX:osc
Asia 210 a woman’s name (short for Joanna)
represja 2 repression, reprisal
kul|-ka 1 small ball, bullet <kula ~DIM:fn
po-|chować 33 to bury; to hide away <chować =chować #done
detal 55 detail; retail
balon 4 balloon, hot-air balloon
rejestr|-ować 12 to register, to record; (się) to register, to sign up <rejestr =zarejestrować ~VRB:ować
marihuana 5 marijuana, cannabis
po-|służ|-yć 274 to serve (as: jako); (się) to use <służyć =posługiwać
mie|-nie 3 property, possessions <mieć ~NOM:vn
komplet 8 set, full set; full house
wz-|budzać 7 to arouse, to inspire, to cause <wzbudzić =wzbudzić ~ASP:ipf
ob-|licz|-enie 3 calculation <obliczyć ~NOM:vn
Floryda 34 Florida
wy-|nalaz|-ek 23 invention <wynaleźć ~NOM:ek
po-|liczyć 14 to count, to calculate; to charge <liczyć =liczyć ~ASP:pf
Dariusz 101 a man’s name
ob-|win|-iać 7 to blame, accuse (of: o) <obwinić =obwinić ~ASP:ipf #||keep …ing
świec|-a 24 candle <świecić
nacjonalizm 4 nationalism
u-|ży|-tk|-owa|-nie 3 use, usage <użytkować ~NOM:vn #(faded)|use
bałagan 4 mess, disorder
Tajlandia 2 Thailand
z-|definiować 10 to define <definiować =definiować ~ASP:pf
blady 510 pale
bańka 502 bubble; (informal) a million
kwestion|-ować 12 to question, challenge <kwestia =zakwestionować ~VRB:ować
nie-|sprawiedliwy 0 unfair, unjust <sprawiedliwy ~ADJ:neg
dźwięk|-owy 0 sound (as in sound effects), audio <dźwięk ~ADJ:owy
inter-|akcj|-a 2 interaction <akcja #between
len|-iwy 40 lazy <leń #|(adjective)
wy-|buch|-owy 0 explosive; hot-tempered <wybuch ~ADJ:owy
za-|inspirować 10 to inspire <inspirować =inspirować ~ASP:pf
środ|-owisk|-owy 0 environmental; community (nurse, work) <środowisko ~ADJ:owy
szum 4 noise, hum; hype
podium 52 podium, platform
granat 8 grenade; navy blue; pomegranate
dyplomacja 2 diplomacy
po-|siad|-acz 35 owner, holder <posiadać ~SFX:agent
rejon|-owy 0 district, local <rejon ~ADJ:owy
wy-|druk|-ować 10 to print, to print out <drukować =drukować ~ASP:pf
emeryt 44 pensioner, retired person
luksus|-owy 0 luxury, luxurious <luksus ~ADJ:owy
Diana 5 a woman’s name
Teresa 5 a woman’s name
wice-|minister 286 deputy minister <minister #deputy
arka 1 ark (as in Noah’s ark)
argentyń|-ski 11 Argentine, Argentinian <Argentyna ~ADJ:ski
o-|dzi|-eż 72 clothing (formal) <odziać #|dress|(noun)
pącz|-ek 19 doughnut; bud (of a flower) <pąk ~DIM:m
diament 8 diamond
po-|zysk|-iwać 109 to win over, to gain, to obtain <pozyskać =pozyskać ~ASP:ipf
święt|-o-|krzy|-ski 11 of the Holy Cross (Świętokrzyskie) region <krzyż ~CMP:compound #holy||cross
szkl|-any 0 glass-, made of glass <szkło #|(adjective)
potępić 41 to condemn =potępiać
narząd 30 organ (of the body)
gigant|-yczny 0 gigantic, enormous <gigant ~INTL:yczny
frakcja 2 faction, group (within a party)
tenis 148 tennis
przysługiwać 808 to be due (to), to be someone’s right
o-|grodz|-enie 3 fence <ogrodzić ~NOM:vn
sałat|-ka 1 salad <sałata ~DIM:fn
bluz|-ka 1 blouse, top <bluza ~DIM:fn
ewaku|-acja 2 evacuation <ewakuować ~INTL:cja
elektorat 8 electorate, voters
pęknąć 238 to burst, to crack, to split =pękać
humanistycz|-ny 0 of the humanities, humanistic <humanistyka ~ADJ:ny
kot|-ka 1 female cat <kot ~SFX:fem
orzech 170 nut
kompromis 4 compromise
biznesmen 53 businessman <biznes
s-|chron|-ienie 3 shelter, refuge <schronić ~NOM:vn
resort 8 ministry, government department
z-|nudz|-ić 50 to bore; (się) to get bored <nudzić =nudzić ~ASP:pf
diagnoza 5 diagnosis
ucz|-en|-nica 24 pupil, student (a girl) <uczeń #||woman
ogród|-ek 19 small garden; beer garden <ogród ~DIM:m
Wiedeń 932 Vienna
kaplica 24 chapel
ze-|jś|-cie 32 descent, way down <zejść ~NOM:vn
prześladować 12 to persecute, to harass, to haunt
dzwon|-ek 19 bell, doorbell; ring <dzwon ~DIM:m
płot 8 fence
komunia 2 communion (in church)
czepiać 25 (się) to pick on, to nitpick; to cling (to) <czepić =czepić
nie-|typ|-owy 0 unusual, atypical <typowy ~ADJ:neg
po-|żegna|-nie 3 farewell <pożegnać ~NOM:vn
partner|-ka 1 partner (a woman) <partner ~SFX:fem
wz-|budzić 50 to arouse, to inspire, to cause <budzić =wzbudzać #up
zapobiegać 18 to prevent <zapobiec =zapobiec
Sydney 36 Sydney
gęsty 107 dense, thick (of soup, fog or hair)
pompa 5 pump; pomp
skłon|-n|-ość 9 tendency, inclination <skłonny ~SFX:osc #incline
prze-|rywać 7 to interrupt, to break off, to stop <przerwać =przerwać ~ASP:ipf
po-|siadł|-ość 9 estate, property <posiadać
autonom|-iczny 0 autonomous <autonomia ~INTL:yczny
odporn|-ość 9 resistance, immunity <odporny ~SFX:osc
z-|walniać 7 to slow down; to sack; to release, to free; (się) to give in one’s notice; to become free (of a seat) <zwolnić =zwolnić ~ASP:ipf #make|free; slow
baran 66 ram; (informal) idiot
kark 13 back of the neck, nape
wy-|przedz|-ić 50 to overtake, to get ahead of <przed =wyprzedzać #out||(verb)
wy-|lecz|-yć 14 to cure, to heal; (się) to get well, to be cured (of: z) <leczyć =leczyć ~ASP:pf
syryj|-ski 11 Syrian <Syria ~ADJ:ski
prorok 17 prophet
szał 37 frenzy, rage, craze
emigr|-ant 44 emigrant <emigrować #|one who
demokrat|-a 100 democrat <demokracja
prze-|mieszcz|-ać 7 to move, to shift; (się) to travel about <przemieścić =przemieścić ~ASP:ipf #||keep …ing
modyfik|-acja 2 modification <modyfikować ~INTL:cja
gonić 214 to chase, to run after
orbita 20 orbit
Mazury 84 Masuria (the lake region)
miedź 315 copper
browar 520 brewery; (slang) beer
katar 26 runny nose, head cold
komisariat 8 police station <komisarz
s-|po-|żywać 7 to consume, to eat (formal) <spożyć =spożyć ~ASP:ipf
gram 64 gram
reduk|-cja 2 reduction, cut <redukować ~INTL:cja
Krym 4 Crimea
za-|miesz|-ki 125 riots <zamieszać #all over|mix
skarb|-owy 0 tax, treasury, revenue <skarb ~ADJ:owy #treasury
drink 60 (alcoholic) drink, cocktail
durny 6 (informal) stupid, dumb
smog 13 smog
szmata 20 rag, cloth
Grek 17 Greek (a man) <Grecja
po-|cał|-ować 81 to kiss; (się) to kiss (each other) <całować =całować ~ASP:pf
cząst|-ka 1 particle, small part <część ~DIM:fn
saga 49 saga
garnitur 26 suit (for a man)
kiełbasa 5 sausage
płód 69 foetus
prefer|-encja 2 preference <preferować ~INTL:cja
nuklearny 0 nuclear
Amsterdam 4 Amsterdam
pust|-ka 1 emptiness, void <pusty #|thing
rektor 29 rector, vice-chancellor (of a university)
s-|palać 7 to burn, to burn up (fuel, calories); (się) to burn up <spalić =spalić ~ASP:ipf #down|burn
kopa 5 heap, pile; sixty (an old measure)
kasyno 15 casino
pretensja 2 grievance, resentment; claim
bilans 186 balance, balance sheet; overall result
jelito 133 intestine, bowel
ideolog|-iczny 0 ideological <ideologia ~INTL:yczny
tęcz|-owy 0 rainbow-, rainbow-coloured <tęcza ~ADJ:owy
nagrodzić 50 to reward, give a prize to =nagradzać
zazdros|-ny 150 jealous, envious <zazdrość ~ADJ:ny
łatw|-ość 9 ease, facility <łatwy ~SFX:osc
tygrys 66 tiger
ostrożn|-ość 9 caution, care <ostrożny ~SFX:osc
ust|-ny 0 oral, spoken <usta ~ADJ:ny
słuch 73 hearing; ear (for music) <słuchać
prób|-ny 0 trial, test, mock, probationary <próba ~ADJ:ny #test
prze-|kształc|-ić 70 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <kształt =przekształcać #over again||(verb)
małżonek 76 husband, spouse (formal)
Maroko 61 Morocco
win|-ić 935 to blame <wina #|(verb)
wy-|marzyć 180 to dream of, to dream up <marzyć #out
wy-|głos|-ić 98 to deliver (a speech), to give (a talk) <głosić =wygłaszać #out
głębok|-ość 9 depth <głęboki ~SFX:osc
inflacja 2 inflation
po-|dar|-ować 10 to give (as a present) <darować
epizod 30 episode, incident; bit part
Igor 126 a man’s name
za-|decydować 242 to decide, to determine <decydować =decydować #done
proporcja 2 proportion, ratio
infekcja 2 infection
fortuna 5 fortune
szef|-owa 144 boss (a woman) <szef ~SFX:fem
grzeczny 6 polite, well-behaved
stan|-owy 0 state-, of a (US) state <stan ~ADJ:owy #state
Georgia 2 Georgia (the US state)
ham|-ulec 231 brake <hamować #|thing that
ślub|-ny 0 wedding, bridal <ślub ~ADJ:ny
transport|-owy 0 transport-, haulage- <transport ~ADJ:owy
przedsiębiorcz|-ość 9 enterprise, entrepreneurship <przedsiębiorczy ~SFX:osc
roz-|budować 10 to extend, to expand, to develop <budować =rozbudowywać #outwards
zasłon|-a 5 curtain, screen, cover <zasłonić
pył 37 dust, powder
małżeń|-ski 11 marital, marriage <małżeństwo ~ADJ:ski
na-|ślad|-ować 12 to imitate, copy <ślad ~VRB:ować #onto
wałęsać 104 (się) to roam about, to loiter (informal)
finał|-owy 0 final (of a match or round) <finał ~ADJ:owy
guzik 16 button
pętla 2 loop, noose; (tram, bus) terminus
Zelandia 2 Zealand (Nowa Zelandia: New Zealand)
czuj|-nik 16 sensor, detector <czuć ~SFX:nik
żon|-aty 63 married (of a man) <żona ~ADJ:aty #wife|having …
fascyn|-ujący 21 fascinating <fascynować ~PART:acy
bagno 245 swamp, marsh; mess
od-|palić 47 to start (an engine); to fire, to launch <palić =odpalać #off|fire
socjalizm 4 socialism
rdzeń 115 core; (spinal) cord; root (of a word)
rejs 4 cruise, voyage; (scheduled) flight
manewr 26 manoeuvre
pirat 44 pirate
wice-|prezes 53 vice-president, deputy chairman <prezes #deputy
osob|-nik 291 individual, specimen <osobny ~SFX:nik
komuna 5 communist regime (informal); commune
wierzch 73 top, upper side
klauzula 80 clause (in a contract)
pokrój 449 kind, sort, ilk (of person)
lipa 5 lime tree; (slang) fake, dud
retoryka 22 rhetoric
menu 36 menu
po-|gotowi|-e 67 ambulance service; standby, readiness <gotowy #(faded)
sam|-o-|obron|-a 5 self-defence <obrona ~CMP:compound #self||defence
od-|dział|-ywa|-nie 3 influence, interaction <oddziaływać ~NOM:vn
zderz|-enie 3 collision <zderzyć ~NOM:vn
roz-|po-|zna|-nie 3 diagnosis; recognition <rozpoznać ~NOM:vn
spółdzielnia 31 cooperative, housing cooperative
sługa 845 servant
zgad|-ywać 173 to guess <zgadnąć =zgadnąć ~ASP:ipf
klą|-twa 5 curse <kląć
zapobiega|-nie 3 prevention <zapobiegać ~NOM:vn
lokat|-a 20 bank deposit, investment; place in a ranking <lokować
neutralny 0 neutral
mal|-ar|-stwo 15 painting (the art) <malarz ~SFX:stwo
piosen|-k|-arz 35 singer <piosenka ~SFX:arz
domin|-acja 2 domination, dominance <dominować ~INTL:cja
Walia 2 Wales
ryn|-k|-owy 0 market <rynek ~ADJ:owy
czterdzieści 380 forty
z-|marn|-ować 10 to waste, to squander; (się) to go to waste <marnować =marnować ~ASP:pf
manipulować 12 to manipulate =zmanipulować
konfront|-acja 2 confrontation <konfrontować ~INTL:cja
ekstremalny 0 extreme
efekt|-ywn|-ość 9 effectiveness, efficiency <efektywny ~SFX:osc #|of …
program|-owy 0 programme, policy, curriculum <program ~ADJ:owy
procesor 51 processor (in a computer)
niniejszy 138 this, the present (in documents)
od-|zywać 25 (się) to speak, to speak up; to get in touch <odezwać =odezwać ~ASP:ipf
wytyczna 208 guideline
lod|-owy 0 ice, icy; ice-cream <lód ~ADJ:owy
irytować 153 to irritate; (się) to get annoyed =zirytować
obiekt|-ywny 6 objective <obiekt ~INTL:alny
za-|walić 47 to mess up, to fail; (się) to collapse <walić =zawalać #over|topple
po-|wierz|-yć 14 to entrust <wierzyć =powierzać #over
przy-|rost 88 increase, growth <przyrosnąć ~NOM:zero
moduł 37 module
bez-|sens|-owny 0 senseless, pointless <bezsens ~ADJ:ny
kabaret 8 cabaret, comedy show
beczka 1 barrel, cask
po-|kochać 33 to come to love, to fall in love with <kochać =kochać ~ASP:pf
stabiln|-ość 9 stability <stabilny ~SFX:osc
izol|-acja 2 isolation; insulation <izolować ~INTL:cja
satelit|-arny 0 satellite <satelita ~INTL:alny
gar 51 big pot; (gary, informal) the washing-up <garnek
szczep|-ienie 3 vaccination <szczepić ~NOM:vn
kanadyj|-ski 11 Canadian <Kanada ~ADJ:ski
fort 8 fort
deficyt 8 deficit, shortage
strzec 864 to guard, to protect; (się) to beware (of)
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
ob-|niżać 7 to lower, reduce; (się) to fall, to go down <obniżyć =obniżyć ~ASP:ipf #make|low
po-|przed|-nik 17 predecessor <poprzedni ~SFX:nik
koza 247 goat
z-|mieścić 456 to fit in, to find room for; (się) to fit <mieścić =mieścić ~ASP:pf
jądro 158 nucleus, core; testicle
u-|przedz|-enie 3 prejudice; advance warning <uprzedzić ~NOM:vn
meczet 8 mosque
s-|po-|ży|-cie 32 consumption <spożyć ~NOM:vn
hejt 8 online hate, abuse
słowiań|-ski 11 Slavic, Slavonic <Słowianin ~ADJ:ski
autobus|-owy 0 bus (as in bus stop) <autobus ~ADJ:owy
o-|grzewa|-nie 3 heating <ogrzewać ~NOM:vn
wariat 44 madman, lunatic
po-|stanawiać 91 to decide, to resolve <postanowić =postanowić ~ASP:ipf #done|decide
palma 5 palm tree
Pacyfik 13 the Pacific
rudy 413 ginger, red-haired, reddish-brown
import 8 import, imports
uniwersyte|-cki 11 university- <uniwersytet ~ADJ:ski
za-|po-|czą|-tk|-ować 10 to start, to initiate <początek =zapoczątkowywać ~VRB:ować #starting
lud|-o-|bój|-stwo 15 genocide <lud ~CMP:compound #people||killing
mak 13 poppy; poppy seeds
klin|-iczny 0 clinical <klinika ~INTL:yczny
rekonstruk|-cja 2 reconstruction, re-enactment; reshuffle <rekonstruować ~INTL:cja
rekrut|-acja 2 recruitment, admissions <rekrutować ~INTL:cja
piersi|-owy 0 chest, breast; (klatka piersiowa) rib cage <pierś ~ADJ:owy
ran|-ić 214 to wound, to injure, to hurt <rana =zranić #|(verb)
litew|-ski 11 Lithuanian <Litwa ~ADJ:ski
powtór|-ka 1 repeat, replay; revision (for a test) <powtórzyć ~NOM:ek
socjal|-ista 42 socialist <socjalizm ~INTL:ista #social
ignorancja 2 ignorance
rów 375 ditch
ekstra-|klas|-a 5 top division, premier league (in sport) <klasa #extra
zmaga|-nie 3 struggle <zmagać ~NOM:vn
służ|-b|-owy 0 business-, work-, official <służba ~ADJ:owy #serve
u-|do-|wad|-n|-iać 18 to prove <udowodnić =udowodnić ~ASP:ipf #||||keep …ing
Magda 34 a first name
części|-owy 0 partial <część ~ADJ:owy
dinozaur 142 dinosaur
wdzięcz|-n|-ość 9 gratitude <wdzięczny ~SFX:osc #thanks
rozpowszechniać 7 to spread, to popularise, to distribute <rozpowszechnić =rozpowszechnić
dziw|-o 15 wonder, marvel; (o dziwo) strangely enough <dziw
chłod|-ny 6 cool, chilly <chłód ~ADJ:ny
patron 53 patron, patron saint
przyzwoity 117 decent, respectable
wy-|tworzyć 206 to produce, to make, to generate <tworzyć =wytwarzać #out
burdel 55 brothel (vulgar); a complete mess (vulgar)
jesien|-ny 0 autumn-, autumnal <jesień ~ADJ:ny
ate|-ista 42 atheist <ateizm ~INTL:ista
nędza 24 poverty, misery
poszkodowany 0 injured, harmed; (the) victim <szkoda
buda 34 shed, kennel; (informal) school
od-|now|-ić 181 to renew, to renovate <nowy =odnawiać ~VRB:ić #back
gapić 261 (się) to stare, to gape (at: na)
wy-|pad 30 short trip, outing; raid, sortie <wypaść ~NOM:zero
roz-|ryw|-k|-owy 0 entertainment, light; fun-loving <rozrywka ~ADJ:owy
magnet|-yczny 0 magnetic <magnes ~INTL:yczny
jury 36 jury (of a contest)
aukcja 2 auction
błękit|-ny 6 sky-blue, light blue <błękit ~ADJ:ny
start|-owy 0 starting, initial; launch- <start ~ADJ:owy
mian|-ować 12 to appoint, name (to a post) <miano ~VRB:ować
Macedonia 2 Macedonia
płomień 115 flame
do-|puszcz|-alny 0 acceptable, permissible <dopuszczać ~ADJ:alny
wy-|tłumacz|-enie 3 explanation <wytłumaczyć ~NOM:vn
koncentrować 129 to focus; (się) to concentrate (on: na) =skoncentrować
Abraham 58 Abraham (in the Bible); a man’s name
Filipiny 84 the Philippines
wrak 13 wreck
pół|finał 37 semi-final <finał ~CMP:compound #half|final
nie-|podleg|-ły 48 independent, sovereign <podległy ~ADJ:neg
koncert|-owy 0 concert- <koncert ~ADJ:owy
tępy 40 blunt; dull; dim, stupid
reżyser|-ia 2 directing, direction (of a film) <reżyser #|(noun)
s-|pód 69 bottom, underside <pod #from|under
cover 26 cover (version of a song)
po-|żądać 38 to desire, to lust after, to covet <żądać #(faded)
lini|-owy 0 linear; flat-rate (tax) <linia ~ADJ:owy
demo 383 demo (recording or version)
konsult|-ant 44 consultant, adviser <konsultować #|one who
dług|-o-|trwał|-y 48 long-lasting, prolonged <trwały ~CMP:compound #long||lasting
zagłębie 67 coalfield, mining region, basin
w-|cisnąć 179 to press, to push in, to squeeze in <cisnąć =wciskać #in
podatny 6 susceptible, prone (to: na)
z-|u-|ży|-cie 32 consumption; wear <zużyć ~NOM:vn #done|(faded)|use
szczątki 330 remains, wreckage
u-|rządz|-ić 50 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <rządzić =urządzać #into shape|order|(verb)
ochot|-nik 17 volunteer <ochota ~SFX:nik
na-|rysować 10 to draw <rysować =rysować #done
w-|kurw|-ić 938 to piss off, to make furious (vulgar) <kurwa =wkurwiać #into||(verb)
jedenaście 161 eleven
Danka 1 a woman’s name (short for Danuta)
na-|stęp|-stwo 15 consequence, result <nastąpić ~SFX:stwo
wz-|now|-ić 181 to resume, to renew <nowy =wznawiać ~VRB:ić #up
klikać 25 to click =kliknąć
pieróg 748 filled dumpling (as in pierogi)
Bartosz 101 a man’s name
grup|-ka 1 small group <grupa ~DIM:fn
krzyż|-owy 0 cross, of the Cross; crusading <krzyż ~ADJ:owy
porcja 2 portion, helping
rap 4 rap (music)
lot|-ni|-ctwo 15 aviation; air force <lotnik ~SFX:stwo
bułka 1 bread roll
po-|gard|-a 34 contempt, scorn <pogardzić ~NOM:zero
gładki 160 smooth, even; plain (unpatterned)
sejm|-owy 0 of the Sejm, parliamentary <sejm ~ADJ:owy
patologia 2 pathology; (social) dysfunction
doświadcz|-ony 388 experienced <doświadczyć ~PART:ny
skutk|-ować 153 to result (in), to have an effect <skutek =poskutkować ~VRB:ować
dyrektywa 5 directive
trop 4 trail, track; clue, lead
prosz|-ek 23 powder <proch ~DIM:m
rozproszyć 14 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter =rozpraszać
diecezja 2 diocese
cesar|-ski 11 imperial, emperor’s; caesarean <cesarz ~ADJ:ski
nie-|po-|rozum|-ienie 3 misunderstanding <porozumienie ~ADJ:neg #not|done|understand|…-ing
Ateny 84 Athens
hamować 12 to brake; to hold back, to inhibit =zahamować
za-|strzeż|-enie 3 reservation, objection <zastrzec ~NOM:vn
nacjonal|-ist|-yczny 0 nationalist, nationalistic <nacjonalista ~INTL:yczny
lew|-a|-cki 11 leftist, far-left (disparaging) <lewak ~ADJ:ski
piętnaście 161 fifteen
prze-|wóz 201 transport, carriage <przewieźć ~NOM:zero
dzwon 4 bell (big)
kurczyć 121 to shrink something; (się) to shrink =skurczyć
Tatry 84 the Tatra Mountains, the Tatras
szkic 62 sketch, draft, outline
po-|sprzątać 33 to tidy up, to clean up <sprzątać =sprzątać ~ASP:pf
faktura 28 invoice; texture
kusić 224 to tempt =skusić
glina 5 clay; cop (slang)
do-|stęp|-n|-ość 9 availability, accessibility <dostępny ~SFX:osc
s-|koncentrować 10 to concentrate, to focus; (się) to concentrate (on: na) <koncentrować =koncentrować ~ASP:pf
doktryna 5 doctrine
s-|prawdz|-ian 4 (school) test, check <sprawdzić
odwiedz|-iny 84 visit, visiting <odwiedzić #|(noun)
mocz 85 urine
roz-|czar|-owa|-nie 3 disappointment <rozczarować ~NOM:vn
konserwat|-ysta 42 conservative (a person) <konserwatyzm ~INTL:ista
płaszcz|-yzna 112 plane, surface; level <płaski
białorus|-ki 11 Belarusian <Białoruś ~ADJ:ski
po-|ślub|-ić 41 to marry, to wed <ślub =poślubiać #done||(verb)
baron 503 baron
hall 55 hall, lobby
pielgrzym|-ka 1 pilgrimage <pielgrzym #|(activity)
chudy 369 thin; lean, low-fat
Konrad 194 a man’s name
getto 133 ghetto
sowa 95 owl
Gorzów 229 Gorzów (a city)
lektor 29 voice-over reader; language teacher
po-|malować 10 to paint; (się) to put on make-up <malować =malować #done
żółw 1025 tortoise, turtle
piramida 34 pyramid
prze-|woź|-nik 17 carrier, transport company, haulier <przewozić ~SFX:nik
ws-|kaza|-nie 3 indication <wskazać ~NOM:vn
prze-|dłuż|-yć 14 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <długi =przedłużać ~VRB:ić #past
gośc|-in|-ny 6 hospitable; guest- (as in guest room) <gościna ~ADJ:ny
gwiezd|-ny 0 star-, stellar, starry <gwiazda ~ADJ:ny
za-|o-|patrz|-enie 3 supply, provision <zaopatrzyć ~NOM:vn
po-|dziw 4 admiration <podziwiać ~NOM:zero
po-|zwać 130 to sue, to take to court <zwać =pozywać #done
cech|-ować 46 to characterise, to mark; (się) to be marked, to be characterised (by: INS) <cecha ~VRB:ować
powol|-ny 6 slow <powoli ~ADJ:ny
gadżet 8 gadget
wy-|palić 47 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <palić =wypalać #|burn
gór|-ka 1 hill, hump <góra ~DIM:fn
wid|-n|-ieć 424 to be visible, to appear <widny #see|-able|(verb)
słow|-nictwo 15 vocabulary <słowo ~SFX:stwo
trybuna 5 stand, platform
okrąg 417 circle (the line)
Singapur 26 Singapore
ziomek 223 mate, buddy (informal)
sprzecz|-n|-ość 9 contradiction, conflict <sprzeczny ~SFX:osc #contradict
herb 4 coat of arms
specjal|-ist|-yczny 0 specialist, specialised <specjalista ~INTL:yczny
spisk|-owy 0 conspiracy, conspiratorial <spisek ~ADJ:owy
deser 26 dessert
wędr|-ówka 1 hike, trek, wandering <wędrować #|(activity)
przy-|witać 33 to welcome, to greet; (się) to say hello (to: z) <witać =witać #arriving
słup 64 post, pillar
wieczor|-ny 0 evening- <wieczór ~ADJ:ny
bon 4 voucher
premia 2 bonus (extra pay)
higiena 5 hygiene
świetl|-ny 0 light (signal, year), of light <światło ~ADJ:ny
u-|bocz|-ny 0 side- (as in side effect), secondary <bok ~ADJ:ny #at
golf 66 golf
jacht 8 yacht
zastęp|-czy 21 substitute, replacement; foster (family) <zastępować #|(adjective)
pięść 9 fist
członk|-ostwo 15 membership <członek ~SFX:stwo
statut 8 charter, articles of association
po-|żegn|-ać 33 to say goodbye to; (się) to say goodbye (to: z) <żegnać =żegnać ~ASP:pf
sweter 189 jumper, sweater
fajka 1 pipe (for smoking); (informal) cigarette
placek 19 flat cake, pancake
odporny 6 resistant, immune (to: na)
rozpowszechnić 39 to spread, to popularise, to distribute <powszechny =rozpowszechniać
rur|-ka 1 thin pipe, tube; straw <rura ~DIM:fn
u-|praw|-n|-ić 39 to entitle, to authorise <prawny =uprawniać ~VRB:ić #make
pastor 354 pastor, minister (of a church)
kozak 16 boot (high)
spam 4 spam (junk email)
Szkocja 2 Scotland
u-|nie-|moż|-liw|-iać 18 to make impossible, to prevent <uniemożliwić =uniemożliwić ~ASP:ipf #||||keep …ing
dusić 224 to strangle; to stew; (się) to choke =udusić
korespond|-encja 2 correspondence, letters <korespondować ~INTL:cja
filozof|-iczny 0 philosophical <filozofia ~INTL:yczny
konsump|-cja 2 consumption <konsumować ~INTL:cja
patriarcha 742 patriarch
Armenia 2 Armenia
s-|kojarz|-enie 3 association (of ideas) <skojarzyć ~NOM:vn
ruch|-omy 0 moving, movable, mobile <ruch #|(adjective)
proch 73 dust; gunpowder
ojcz|-ysty 77 native (land, language) <ojciec #|of …
zapas|-owy 0 spare, reserve, backup <zapas ~ADJ:owy
po-|żyw|-ienie 3 food, nourishment <żywić ~NOM:vn #(faded)
hak 16 hook
nie-|do-|stęp|-ny 0 inaccessible, unavailable <dostępny ~ADJ:neg
gówni|-any 0 shitty, crap (vulgar) <gówno #|(adjective)
motyl 262 butterfly
za-|sił|-ek 23 benefit, allowance (from the state) <zasilić ~NOM:ek
u-|cierpieć 484 to suffer, to be harmed <cierpieć =cierpieć #done
niedobór 74 shortage, deficiency
za-|gub|-ić 41 to lose, to mislay; (się) to get lost <gubić =gubić ~ASP:pf
tanecz|-ny 0 dance-, dancing <taniec ~ADJ:ny
waż|-n|-ość 9 importance; validity <ważny ~SFX:osc
w-|liczać 38 to include, to count in <wliczyć =wliczyć ~ASP:ipf
dron 148 drone
dyktator 29 dictator
szachy 75 chess
o-|świetl|-enie 3 lighting <oświetlić ~NOM:vn
indeks 4 index; student’s record book
drut 391 wire; knitting needle
mazur|-ski 11 of Masuria (the lake region) <Mazury ~ADJ:ski
przy-|spieszyć 14 to speed up, to accelerate; to bring forward <spieszyć =przyspieszać #extra
zbrodn|-iarz 35 criminal (guilty of a serious crime) <zbrodnia ~SFX:arz
kuzyn|-ka 1 cousin (a woman) <kuzyn ~SFX:fem
Zygmunt 282 a man’s name
sol|-owy 0 solo <solo ~ADJ:owy
sam|-o-|poczu|-cie 32 mood, how one feels, well-being <poczucie ~CMP:compound #self||feel
bagaż 85 luggage, baggage
rozpacz 72 despair
godzin|-ny 0 hour-long, one-hour <godzina ~ADJ:ny
stos 4 pile, heap, stack
hipoteza 5 hypothesis
interpretować 12 to interpret =zinterpretować
skłonić 96 to induce, to prompt, to persuade; (się) to bow (to: DAT) =skłaniać
nie-|wol|-ni|-ctwo 15 slavery <niewolnik ~SFX:stwo
wuj 97 uncle
koc 178 blanket
tecz|-ka 1 briefcase; folder, file <teka ~DIM:fn
skłon|-ny 6 inclined, willing, prone (to: do) <skłonić ~ADJ:ny #incline
order 26 medal, order (a decoration)
prze-|jś|-ci|-owy 0 temporary, transitional <przejście ~ADJ:owy
koszt|-owny 6 expensive, costly <koszt ~ADJ:ny
komp 66 computer (informal) <komputer
sporządzić 50 to draw up, to prepare, to make =sporządzać
pluć 753 to spit =plunąć
legion 4 legion
za-|bez-|piecz|-ać 7 to protect, to secure, to safeguard; (się) to protect oneself (against: przed) <zabezpieczyć =zabezpieczyć ~ASP:ipf #|||keep …ing
komin 64 chimney
przestrzen|-ny 0 spatial, three-dimensional <przestrzeń ~ADJ:ny
od-|tworzyć 206 to recreate, to restore; to play back <tworzyć =odtwarzać #back
o-|burz|-yć 14 to outrage; (się) to be outraged <burzyć =oburzać #(faded)
gigant 590 giant
od-|budować 10 to rebuild, to restore <budować =odbudowywać #back
członk|-ini 212 member (a woman) <członek ~SFX:fem
wice-|prezydent 44 vice-president; deputy mayor <prezydent #deputy
dekret 8 decree
gier|-ka 1 (little) game <gra ~DIM:fn
za-|żądać 284 to demand <żądać =żądać ~ASP:pf
wy-|pożyczyć 14 to borrow, to hire; to lend out <pożyczyć =wypożyczać #out
lunch 62 lunch
spowiedź 176 confession (in church) <spowiadać
wiać 928 to blow (of the wind) =powiać
polować 129 to hunt (for: na) =upolować
apel|-ować 288 to appeal (to: do, for: o) <apel =zaapelować ~VRB:ować
zł|-oś|-liwy 40 malicious, spiteful; malignant <złość ~ADJ:liwy
byk 60 bull; (informal) spelling mistake
nie-|wygod|-ny 0 uncomfortable; inconvenient, awkward <wygodny ~ADJ:neg
w-|nios|-k|-ować 129 to conclude, to infer; to apply (for: o) <wniosek =wywnioskować ~VRB:ować
słup|-ek 19 post, bollard; goalpost <słup ~DIM:m
u-|sprawiedliw|-iać 7 to justify, to excuse; (się) to make excuses, to justify oneself <usprawiedliwić =usprawiedliwić ~ASP:ipf #||keep …ing
wid|-ownia 31 audience; auditorium <widz ~SFX:place
po-|bór 74 conscription; collection (of tolls); intake <pobrać ~NOM:zero
łysy 0 bald
pełn|-ia 31 fullness; full moon <pełny #full|(noun)
dywizja 2 division (of an army)
guz 147 bump, lump, tumour
roz-|pad 30 break-up, disintegration, decay <rozpaść ~NOM:zero
remis 4 draw, tie (in sport)
Szwed 478 Swede <Szwecja
za-|dłuż|-enie 3 debt <zadłużyć ~NOM:vn
delta 20 delta (river mouth or Greek letter)
rumuń|-ski 11 Romanian <Rumunia ~ADJ:ski
kreować 12 to create, shape =wykreować
rehabilit|-acja 2 rehabilitation, physiotherapy <rehabilitować ~INTL:cja
imigr|-acja 2 immigration <imigrować ~INTL:cja
s-|krzywdzić 50 to harm, to hurt, to wrong <krzywdzić =krzywdzić ~ASP:pf
z-|równoważ|-ony 45 balanced, level-headed; sustainable <zrównoważyć ~PART:ny
gruz 4 rubble, debris
komunikować 46 to communicate, to announce; (się) to communicate (with: z) =zakomunikować
za-|not|-ować 10 to note down; to record <notować =notować ~ASP:pf
sms 847 text message
Bośnia 31 Bosnia
gener|-ator 51 generator <generować #|thing that
wulkan 4 volcano
majtki 125 knickers, underpants
banknot 8 banknote
impuls 4 impulse, stimulus
z-|ignorować 10 to ignore <ignorować =ignorować ~ASP:pf
u-|mysł|-owy 0 mental, intellectual <umysł ~ADJ:owy
zlecić 70 to commission, to assign, to order (work) =zlecać
supermarket 8 supermarket
tweet|-ować 106 to tweet <tweet =zatweetować ~VRB:ować
za-|skak|-iwać 109 to surprise, to take by surprise <zaskoczyć =zaskoczyć ~ASP:ipf
Rom 58 Rom (one of the Roma)
szkol|-ić 881 to train, to instruct <szkoła =wyszkolić #|(verb)
psychiatr|-yczny 0 psychiatric <psychiatria ~INTL:yczny
dziad 577 (rude) old man; beggar; grandfather
chwil|-ka 1 a moment, a second <chwila ~DIM:fn
hierarchia 2 hierarchy
Teksas 4 Texas
przysięg|-a 462 oath <przysięgać
skocz|-ek 76 jumper; (skoczek narciarski) ski jumper <skoczyć #|one who
rywal|-izować 129 to compete (with: z) <rywal ~VRB:ować
machać 18 to wave =machnąć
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
cera 28 complexion, skin (of the face)
pod-|palić 47 to set fire to, to set alight <palić =podpalać #under|burn
za-|spoko|-ić 165 to satisfy, to meet (a need) <spokój =zaspokajać #make||(verb)
preferować 12 to prefer
trylogia 2 trilogy
pszczoła 335 bee
u-|rodz|-in|-owy 0 birthday- <urodziny ~ADJ:owy
rata 20 instalment
motyw|-ować 12 to motivate; to justify <motyw =zmotywować ~VRB:ować
prefektura 28 prefecture
sam|-o-|bój|-czy 21 suicidal, suicide <samobójca #|||(adjective)
person|-alny 0 personal; personnel, staff <personel ~INTL:alny #person
prowokować 12 to provoke =sprowokować
za-|montować 10 to install, to fit, to mount <montować =montować ~ASP:pf
grub|-ość 9 thickness <gruby ~SFX:osc
ryzyk|-owny 6 risky <ryzyko ~ADJ:ny
star|-ost|-a 858 district governor; class representative <stary #|-ness
swo|-isty 77 distinctive, peculiar; a kind of <swój ~ADJ:aty
ordynacja 2 (electoral) law, (tax) code
gorzki 11 bitter
londyń|-ski 11 London, of London <Londyn ~ADJ:ski
sedno 15 heart (of the matter), crux, essence
brew 518 eyebrow
gacie 175 (informal) underpants
informat|-ycz|-ny 0 IT-, computing- <informatyka ~ADJ:ny
klip 4 clip, music video
z-|męcz|-enie 3 tiredness <zmęczyć ~NOM:vn
tanc|-erz 35 dancer <taniec ~SFX:arz
hormon 4 hormone
śród-|mieści|-e 32 city centre <miasto #in the middle of
rzeź 315 slaughter, massacre
zakon|-nic|-a 24 nun <zakonnik
szwajcar|-ski 11 Swiss <Szwajcaria ~ADJ:ski
latarnia 31 street lamp, lantern; lighthouse
taras 4 terrace
gwardia 2 guard (a military unit)
paraf|-ialny 0 parish (church, priest) <parafia ~INTL:alny
szambo 15 cesspit, septic tank
pułk 13 regiment
za-|łatw|-iać 7 to arrange, to deal with, to sort out; (się) to relieve oneself, to go to the toilet <załatwić =załatwić ~ASP:ipf #||keep …ing
klas|-owy 0 class- (at school or in society) <klasa ~ADJ:owy
huta 20 steelworks
wykroczenie 3 minor offence
z-|god|-n|-ość 9 agreement, conformity, compatibility <zgodny ~SFX:osc
Jadwiga 49 a woman’s name
ekscytować 157 to excite; (się) to get excited =podekscytować
bombard|-ować 12 to bomb, to bombard <bomba =zbombardować ~VRB:ować
skup|-ienie 3 concentration, focus <skupić ~NOM:vn
pod-|ekscytować 10 to excite <ekscytować =ekscytować ~ASP:pf
blask 13 glow, shine
kwitnąć 317 to bloom, flower; to flourish =zakwitnąć
Madagaskar 26 Madagascar
roz-|czar|-ować 10 to disappoint; (się) to be disappointed <czarować =rozczarowywać #un-
obe-|jś|-cie 32 way round, workaround <obejść ~NOM:vn
batalion 4 battalion
co|rocz|-ny 0 annual, yearly <rok ~ADJ:ny #every|year
dzien|-nik|-ar|-ski 11 journalistic, journalist’s <dziennikarz ~ADJ:ski
kask 13 helmet
Bałtyk 13 the Baltic (Sea)
Oskar 126 a man’s name
kurator 29 guardian, probation officer; curator
przy-|tulić 47 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <tulić =przytulać #close
fenomen 4 phenomenon, marvel
teren|-owy 0 off-road; field-, local <teren ~ADJ:owy
profesjonal|-ista 42 professional, expert <profesjonalny ~INTL:ista #professional
roz-|da|-nie 3 deal (of cards); award ceremony <rozdać ~NOM:vn
nie-|jaki 11 a certain, one (before a name) <jaki #some
rzetelny 6 reliable, conscientious, honest
kreatyw|-n|-ość 9 creativity <kreatywny ~SFX:osc
do-|bór 74 selection, choice <dobrać ~NOM:zero
na-|ciskać 7 to press; to put pressure on <nacisnąć =nacisnąć ~ASP:ipf
design 4 design (of objects, interiors)
troszcz|-yć 121 (się) to care (for: o), to look after <troska =zatroszczyć #|(verb)
za-|istnieć 220 to come into being; to make one’s mark <istnieć =istnieć #starting
prze-|dłuż|-enie 3 extension <przedłużyć ~NOM:vn
radar 26 radar
pod-|po-|rząd|-k|-ować 10 to subordinate; (się) to submit, to comply <porządkować =podporządkowywać #under|along|row|thing
marketing|-owy 0 marketing <marketing ~ADJ:owy
rośl|-in|-ny 0 plant, vegetable, plant-based <roślina ~ADJ:ny
cel|-owy 0 deliberate, intentional <cel ~ADJ:owy
u-|zupełn|-ienie 3 supplement, addition <uzupełnić ~NOM:vn
siedl|-isko 61 habitat, homestead ~SFX:isko #settle
Oświęcim 275 Oświęcim (site of the Auschwitz camp)
krzywy 0 crooked
wielka|noc|-ny 0 Easter- <Wielkanoc ~ADJ:ny
aktyw|-ista 42 activist <aktywny ~INTL:ista
głow|-ica 24 warhead; head (of a machine) <głowa #|thing
na-|rażać 7 to expose (to: na), put at risk; (się) to expose oneself (to: na), to risk <narazić =narazić ~ASP:ipf #|strike
sztywny 6 stiff, rigid
ob-|raź|-liwy 40 offensive, insulting <obrazić ~ADJ:liwy #(faded)|strike
spieszyć 852 (się) to hurry =pospieszyć
propagand|-owy 0 propaganda, propagandist <propaganda ~ADJ:owy
komfort 8 comfort
cofać 18 to move back, to reverse; (się) to step back =cofnąć
kombinować 87 to scheme, to wangle; to combine =skombinować
nadzor|-czy 21 supervisory <nadzór #|(adjective)
u-|częszcz|-ać 7 to attend (a school, a course) <częsty #(faded)||(verb)
zombie 313 zombie
zdobić 993 to decorate, to adorn =ozdobić
zaraz|-a 5 plague, pestilence, epidemic <zarazić
architekton|-iczny 0 architectural <architektura ~INTL:yczny
po-|szerz|-yć 14 to widen, to broaden, to expand <szeroki =poszerzać ~VRB:ić #make
rekomend|-acja 2 recommendation <rekomendować ~INTL:cja
wrażliw|-ość 9 sensitivity <wrażliwy ~SFX:osc
gór|-ni|-ctwo 15 mining <górnik ~SFX:stwo
tango 61 tango
doświadczać 7 to experience, to undergo <doświadczyć =doświadczyć
biodro 158 hip
sztandar 26 banner, flag
parodia 2 parody
s-|kraść 471 to steal <kraść =kraść #off
za-|oszczędzić 50 to save (money, time) <oszczędzić =oszczędzać #for keeps
dynam|-iczny 6 dynamic <dynamika ~INTL:yczny
los|-owy 0 random, chance <los ~ADJ:owy #chance
pula 80 pool, pot (of money, prizes)
tablicz|-ka 1 plaque, small sign; bar (of chocolate) <tablica ~DIM:fn
opiek|-uń|-czy 21 caring, protective; welfare (state) <opiekun #|one who|(adjective)
po-|tok 13 stream, torrent <tok #along|flow
o-|podatk|-owa|-nie 3 taxation <opodatkować ~NOM:vn
Rita 20 a woman’s name
od-|głos 4 sound, noise <głos #back
po-|karm 4 food, nourishment; breast milk <karmić ~NOM:zero #(faded)
syf 4 filth, a mess (slang, crude)
Mińsk 16 Minsk
kwadrat 8 square
segment 8 segment, section; wall unit
psychika 22 psyche, mind
sekta 20 sect, cult
po-|więk|-sz|-ać 7 to enlarge, to increase; (się) to grow, to get bigger <powiększyć =powiększyć ~ASP:ipf #|||keep …ing
mag 187 sorcerer, wizard
Damian 58 a man’s name
celebryta 100 celebrity
sens|-owny 6 sensible, reasonable, meaningful <sens ~ADJ:ny
przy-|kład|-owy 0 sample, given as an example <przykład ~ADJ:owy
rabat 8 discount
nie-|pewny 0 uncertain, unsure <pewny ~ADJ:neg
boks 4 boxing; stall, cubicle
magister 680 holder of a master’s degree
po-|ciągać 7 to attract, to appeal to; to pull (at: za) <pociągnąć =pociągnąć ~ASP:ipf #(faded)
wy-|strzel|-ić 47 to fire, to shoot; to launch <strzelić =wystrzeliwać #out
sobot|-ni 56 Saturday <sobota #|(adjective)
wspól|-nik 17 business partner; accomplice <wspólny ~SFX:nik
kaliber 410 calibre
ryb|-ka 1 little fish <ryba ~DIM:fn
ziem|-ny 0 earth, ground; natural (gas) <ziemia ~ADJ:ny
na-|malować 10 to paint (a picture) <malować =malować ~ASP:pf
wahać 18 (się) to hesitate; to vary, to fluctuate =zawahać
czerń 120 black, blackness <czarny
wał 37 embankment; shaft
Borys 58 a man’s name
kończ|-yna 5 limb <koniec #|(noun)
gryźć 607 to bite, to chew; (się) to clash (colours) =ugryźć
adopc|-ja 2 adoption <adoptować #|(noun)
dylemat 8 dilemma
ze-|rwa|-nie 3 breaking off, break-up <zerwać ~NOM:vn
licz|-nik 16 meter, counter; numerator <liczyć ~SFX:nik
koncentrac|-yjny 0 concentration- (of a camp) <koncentracja ~INTL:yjny #concentrate
roz-|przestrzen|-iać 7 to spread; (się) to spread <rozprzestrzenić =rozprzestrzenić ~ASP:ipf #||keep …ing
kilo 36 kilo <kilogram
troje 257 three (children, or a mixed group)
szyć 199 to sew =uszyć
prymitywny 6 primitive, crude
koktajl 55 cocktail; milkshake, smoothie
za-|nie-|poko|-ić 165 to worry, to alarm; (się) to get worried <niepokoić =niepokoić ~ASP:pf #||peace|(verb)
klasyka 22 the classics
z-|martw|-ienie 3 worry <zmartwić ~NOM:vn
archeolog|-iczny 0 archaeological <archeologia ~INTL:yczny
pointa 20 punchline, point (of a story)
koch|-an|-ek 76 lover (a man) <kochać #love|…-ed|one who
po-|szanowa|-nie 3 respect <szanować ~NOM:vn #done
kukurydza 163 maize, sweetcorn
za-|sil|-ać 7 to power, to supply, to feed <zasilić =zasilić ~ASP:ipf #||keep …ing
za-|kłóc|-enie 3 disturbance, interference <zakłócić ~NOM:vn
z-|modyfikować 10 to modify <modyfikować =modyfikować ~ASP:pf
burak 362 beetroot; (insulting) yokel, lout
kanclerz 35 chancellor
talk 13 talc, talcum powder
równa|-nie 3 equation <równać ~NOM:vn
nie-|widz|-ialny 0 invisible <widzialny ~ADJ:neg #not|see|-able
fryzjer 29 hairdresser, barber
monopol 55 monopoly
nadzor|-ować 12 to supervise, oversee <nadzór ~VRB:ować
myśliwy 168 hunter
zachwycać 86 to delight; (się) to rave about =zachwycić
u-|zbroj|-enie 3 arms, armament <uzbroić ~NOM:vn #|arms, gear
godzić 599 to reconcile; (się) to agree (to: na) =pogodzić
po-|gar|-sz|-ać 18 to make worse; (się) to get worse <pogorszyć =pogorszyć ~ASP:ipf #|||keep …ing
fikc|-yjny 0 fictional, fictitious <fikcja ~INTL:yjny
ubó|-stwo 15 poverty <ubogi ~SFX:stwo
Murzyn 53 black man (an old word, now felt to be offensive)
wy-|przedz|-ać 7 to overtake; to be ahead of <wyprzedzić =wyprzedzić ~ASP:ipf #||keep …ing
wydaw|-niczy 21 publishing, publisher’s <wydawnictwo #publish|(adjective)
dług|-o-|termin|-owy 0 long-term <termin ~CMP:compound #long||term
po-|leg|-ły 48 fallen, killed in action <polec ~PART:ly #done|lie|that has …
perła 264 pearl
lubuski 11 of the Lubusz region (in the west)
fanatyk 17 fanatic
czosnek 23 garlic
maść 9 ointment
ostrz|-e 92 blade <ostry
za-|braniać 86 to forbid, to ban <zabronić =zabronić ~ASP:ipf
zioło 415 herb
szczęka 22 jaw
autentyczny 6 authentic, genuine
Kreml 137 the Kremlin
szata 20 robe, garment
operować 12 to operate (on) =zoperować
dojrzeć 220 to ripen, to mature; to catch sight of =dojrzewać
buzia 31 (affectionate) face, mouth; kiss
odsłon|-a 5 new version; page view; scene (of a play) <odsłonić
pseudo 36 nickname, alias; pseudo-, sham <pseudonim
gejow|-ski 11 gay <gej ~ADJ:ski
drzeć 392 to tear; (się) to yell, to scream (informal) =podrzeć
nie-|oficj|-alny 0 unofficial, informal <oficjalny ~ADJ:neg
analit|-yk 17 analyst <analiza #|one who
angl|-o-|języcz|-ny 0 English-speaking, English-language <język ~CMP:compound #English||language
Zabrze 92 Zabrze (a city in Silesia)
subtelny 6 subtle, delicate
rozważa|-nie 3 consideration <rozważać ~NOM:vn
od-|czyt 8 reading (of a meter); lecture, talk <odczytać ~NOM:zero
z-|weryfikować 10 to verify <weryfikować =weryfikować ~ASP:pf
wy-|czuwać 38 to sense, to feel, to detect <wyczuć =wyczuć ~ASP:ipf
marchew|-ka 1 carrot <marchew ~DIM:fn
wy-|czu|-cie 32 feel, sense, tact <wyczuć ~NOM:vn
turbo 36 turbo, turbocharger
idol 116 idol
po-|patrzyć 82 to look (at: na), to have a look <patrzyć =patrzyć ~ASP:pf
norwe|-ski 11 Norwegian <Norwegia ~ADJ:ski
identyfikować 12 to identify =zidentyfikować
tak|-owy 0 such, such a one (formal) <taki
kaseta 20 cassette, tape
strzała 114 arrow
gramatyka 22 grammar
za-|rezerw|-ować 10 to book, to reserve <rezerwować =rezerwować ~ASP:pf
więz|-ien|-ny 0 prison- <więzienie ~ADJ:ny
nie-|let|-ni 56 underage <lato #|year|(adjective)
menadżer 126 manager
blondyn|-ka 1 blonde, fair-haired woman <blondyn ~SFX:fem
po-|średni 56 indirect; intermediate <średni #(faded)|middle
nuta 20 note (in music); hint, touch
oliwa 5 olive oil
żenujący 21 embarrassing
symbol|-izować 474 to symbolise <symbol ~VRB:ować
studnia 31 well (for water)
biel|-ić 509 to whiten, to whitewash <biały ~VRB:ić
nie-|istot|-ny 0 unimportant, irrelevant <istotny ~ADJ:neg
pot 8 sweat
nad-|miar 26 excess, surplus <miara #over
koryto 133 trough; riverbed
po-|dróż|-nik 17 traveller, explorer <podróż ~SFX:nik
na-|ucz|-ać 7 to teach (formal) <nauczyć =nauczyć ~ASP:ipf #||keep …ing
pomoc|-nicz|-y 21 auxiliary, ancillary <pomocnik
systemat|-yczny 6 systematic, regular <system ~INTL:yczny
święc|-ić 230 to bless; to celebrate; (się) to be brewing (co się święci: what is going on) <święty =poświęcić ~VRB:ić
łyżka 1 spoon
szereg|-owy 0 terraced (dom szeregowy); ordinary, rank-and-file; (as a noun) private (soldier) <szereg ~ADJ:owy
wy-|ciek 13 leak, spill <wyciec ~NOM:zero
zwycię|-ski 11 victorious, winning <zwycięzca ~ADJ:ski
Nepal 55 Nepal
łąka 22 meadow
nieograniczony 45 unlimited <ograniczyć
żałoba 191 mourning
mis|-ka 1 bowl <misa #bowl|little
rakiet|-owy 0 rocket, missile <rakieta ~ADJ:owy
cukier|-ek 543 a sweet, a piece of candy <cukier ~DIM:m
od-|różn|-iać 18 to distinguish, to tell apart <odróżnić =odróżnić ~ASP:ipf #||keep …ing
blacha 134 sheet metal; baking tray
wy-|chow|-awczy 21 educational, of upbringing; childcare (leave) <wychować #to the end|rear|(adjective)
pigułka 1 pill
perfekc|-yjny 6 perfect, flawless <perfekcja ~INTL:yjny
fan|-ka 1 fan (a woman) <fan ~SFX:fem
spektrum 52 spectrum
o-|zdob|-ny 6 decorative, ornamental <ozdoba ~ADJ:ny
truć 199 to poison =otruć
przy-|kryw|-ka 1 lid; cover (for something shady) <przykrywać ~NOM:ek #down onto|cover
waha|-nie 3 hesitation; fluctuation <wahać ~NOM:vn
paragraf 4 section, paragraph (of a law)
od-|liczać 7 to count down; to deduct <odliczyć =odliczyć ~ASP:ipf
po-|praw|-n|-ość 9 correctness <poprawny ~SFX:osc
obligacja 2 bond (in finance)
skarpet|-ka 1 sock <skarpeta ~DIM:fn
ob-|rób|-ka 1 processing, treatment <obrobić ~NOM:ek #all around|do
cham 366 boor, lout
alfabet 8 alphabet
elewacja 2 façade
belka 1 beam (of wood)
pospolity 117 common, ordinary
biżuteria 2 jewellery
tele-|komunikac|-yjny 0 telecommunications <telekomunikacja ~INTL:yjny
doktor|-at 8 doctorate, PhD <doktor #|(noun)
dynamika 22 dynamics
reklam|-ować 12 to advertise; to complain about (goods) <reklama ~VRB:ować
zboże 990 grain, cereals
wdowa 95 widow
ring 13 boxing ring
kreska 1 line, dash, stroke
autonomia 2 autonomy
dobr|-o-|byt 8 prosperity <byt ~CMP:compound #good||being
hotel|-owy 0 hotel (as in hotel room) <hotel ~ADJ:owy
pasożyt 215 parasite
brud 30 dirt
zwierz|-ak 60 animal, pet <zwierzę #|(informal)
robak 60 worm, bug
samiec 826 male (of an animal) <sam
pal|-ny 0 flammable, combustible; (broń palna) a firearm <palić ~ADJ:alny
prze-|mow|-a 95 speech, address <przemówić #through|speak
lojaln|-ość 9 loyalty <lojalny ~SFX:osc
przy-|mus 4 compulsion <przymusić ~NOM:zero #to|have to
od-|cień 115 shade, hue <cień
upamiętniać 18 to commemorate =upamiętnić
konkurenc|-yjny 0 competitive; rival <konkurencja ~INTL:yjny
ogóln|-o-|kształc|-ący 21 giving a general education (liceum ogólnokształcące) <kształcić ~CMP:compound #general||shape
walnąć 90 to hit, to bang, to whack <walić =walić
wy-|kończ|-yć 14 to finish off; to wear out <kończyć =wykańczać #to the end
o-|pas|-ka 1 band (round the head or the arm); (opaska uciskowa) tourniquet <pas ~NOM:ek #around|belt|thing
prze-|j|-ęty 63 excited, moved, worried <przejąć ~PART:ny #through|take
narta 20 ski
stadium 52 stage (of an illness, a project)
o-|pracow|-ywać 68 to work out, to develop, to draw up <opracować =opracować ~ASP:ipf
okupować 12 to occupy
menedżer 126 manager
naleśnik 174 pancake, crêpe
pała 114 truncheon; F, the lowest mark (informal)
lawa 5 lava
w-|ciskać 7 to press, to push in, to squeeze in <wcisnąć =wcisnąć ~ASP:ipf
u-|zupełn|-ić 39 to complete, to supplement, to top up <zupełny =uzupełniać ~VRB:ić #make
po-|grzeb|-owy 0 funeral <pogrzeb ~ADJ:owy
mąka 22 flour
elf 308 elf
s-|formuł|-owa|-nie 3 wording, phrase <sformułować ~NOM:vn
kontakt|-ować 46 to put in touch; (się) to get in touch <kontakt =skontaktować ~VRB:ować
erotyczny 0 erotic
pod-|sum|-ować 10 to sum up, to summarise <sumować =podsumowywać #under
włókno 245 fibre
s-|późn|-ić 39 (się) to be late (for: na) <późny =spóźniać ~VRB:ić #make
wilgot|-ny 6 damp, moist <wilgoć ~ADJ:ny
zupełny 6 complete, total
wy-|po-|wiedz|-enie 3 notice (ending a contract) <wypowiedzieć ~NOM:vn
gruz|-iński 11 Georgian <Gruzja ~ADJ:ski
kosz|-yk 16 basket <kosz ~DIM:m
panorama 5 panorama, skyline
za-|sugerować 10 to suggest, to hint <sugerować =sugerować ~ASP:pf
Monachium 52 Munich
cząst|-eczka 1 molecule <cząstka ~DIM:fn
entuzjazm 4 enthusiasm
u-|czc|-iw|-ość 9 honesty <uczciwy ~SFX:osc
po-|ży|-tecz|-ny 6 useful <pożytek ~ADJ:ny
gwałc|-iciel 116 rapist <gwałcić ~SFX:agent
nie-|pewn|-ość 9 uncertainty <niepewny ~SFX:osc
zmagać 18 (się) to struggle, to grapple (with: z)
kub|-ański 11 Cuban <Kuba ~ADJ:ski #Cuba
bez-|u-|ży|-tecz|-ny 0 useless <użyteczny ~ADJ:neg
przeciw-|działa|-nie 3 counteraction <przeciwdziałać ~NOM:vn
ława 5 bench; coffee table
na-|po|-ić 434 to give a drink to, to water (animals) <poić =poić #full
milicja 2 militia; police (in communist Poland)
poprzedzać 7 to precede, to come before <poprzedzić =poprzedzić
pierścion|-ek 19 ring (on a finger) <pierścień ~DIM:m
z-|dziw|-ienie 3 surprise, astonishment <zdziwić ~NOM:vn
bas 4 bass (a voice, a guitar)
mobiliz|-acja 2 mobilisation <mobilizować ~INTL:cja
o-|ciepl|-enie 3 warming; insulation <ocieplić ~NOM:vn
po-|strzel|-ić 47 to shoot and wound <strzelić #(faded)|shoot|(verb)
biuletyn 4 bulletin, newsletter
matma 5 maths (school slang) <matematyka
dzik 60 wild boar <dziki
zainicjować 10 to initiate
koordyn|-ator 29 coordinator <koordynować #|one who
łow|-ca 43 hunter <łowić ~SFX:agent
portugal|-ski 11 Portuguese <Portugalia ~ADJ:ski
animować 103 to animate
fach|-owiec 124 expert, tradesman <fachowy ~SFX:agent
nie-|praw|-dz|-iwy 0 untrue, false <prawdziwy ~ADJ:neg
koperta 20 envelope
szpieg 190 spy
s-|tocz|-nia 31 shipyard <toczyć ~SFX:place #down|roll
trening|-owy 0 training <trening ~ADJ:owy
po-|karm|-owy 0 food, digestive <pokarm ~ADJ:owy
prze-|wozić 348 to transport <wozić =przewieźć #across
roz-|głos 4 publicity, fame <rozgłosić #outwards
warga 49 lip
za-|kwalifikować 10 to qualify, to classify <kwalifikować =kwalifikować ~ASP:pf
sensacja 2 sensation
do-|tyk 13 touch <dotykać #as far as|touch
prac|-ownicz|-y 21 workers’, staff- <pracownik #|the … one
pluton 4 platoon; Pluto; plutonium
klon 639 maple (klonu); clone (klona)
jeleń 409 stag, red deer; (informal) sucker
u-|kształt|-ować 10 to shape, form; (się) to take shape, to form <kształtować =kształtować ~ASP:pf
magister|-ski 11 master’s (degree, thesis) <magister ~ADJ:ski
wolontari|-at 8 voluntary work <wolontariusz #|(noun)
o-|chronić 96 to protect (from: przed) <chronić =chronić ~ASP:pf
terminal 137 terminal
zając 975 hare
form|-ować 12 to form, to shape <forma =uformować ~VRB:ować
wielokrotny 0 multiple, repeated
konserw|-acja 2 maintenance, conservation <konserwować ~INTL:cja
wy-|śmiewać 7 to make fun of, to ridicule; (się) to make fun, to laugh (at: z) <wyśmiać =wyśmiać ~ASP:ipf
temat|-yczny 0 thematic, themed <temat ~INTL:yczny
awantura 28 row, scene
Tunezja 2 Tunisia
krzywdzić 136 to harm, to hurt, to wrong =skrzywdzić
sierota 20 orphan
błyszczeć 135 to shine, gleam
głup|-iec 594 fool <głupi #stupid|one who
krata 20 bars, grating; check (pattern)
reaktor 51 reactor
centy-|metr 51 centimetre; tape measure <metr #hundredth
osiedlić 237 (się) to settle =osiedlać
z-|lot 8 rally, gathering <zlecieć ~NOM:zero #together|flight
kryształ 37 crystal
za-|deklarować 10 to declare, to pledge <deklarować =deklarować ~ASP:pf
za-|kąt|-ek 19 nook, quiet corner <kąt ~DIM:m #behind|corner|little
Belgrad 30 Belgrade
Wielkopolska 22 Greater Poland (the region around Poznań)
nić 416 thread
interfejs 4 interface
narzeka|-nie 3 complaining <narzekać ~NOM:vn
u-|biór 74 dress, clothing <ubrać #(faded)|take
wy-|mierz|-yć 14 to measure out; to aim <mierzyć =wymierzać #out
papie|-ski 11 papal <papież ~ADJ:ski
oszczędzić 50 to save; to spare =oszczędzać
s-|płacić 70 to pay off, to repay <płacić =spłacać #down
elegancki 582 elegant, smart
roz-|patrzyć 14 to consider, to examine (a matter) <patrzeć =rozpatrywać
mróz 201 frost, freezing weather
za-|brzmieć 493 to sound, to ring out <brzmieć =brzmieć #starting
frustr|-acja 2 frustration <frustrować ~INTL:cja
los|-owa|-nie 3 draw (of lots, a lottery) <losować ~NOM:vn #lot
średni|-o-|wiecz|-ny 0 medieval <średniowiecze ~ADJ:ny
mur|-owany 0 brick, stone; dead certain (informal) <murować ~PART:ny #wall
rockowy 0 rock (music)
luksus 4 luxury
kurz 85 dust
selekcja 2 selection
dyplomata 100 diplomat
wygoda 105 comfort, convenience
ob-|rot|-owy 0 revolving <obrót ~ADJ:owy
prze-|sł|-anka 1 premise, indication <przesłać #ahead|send|thing
pryzmat 8 prism; (przez pryzmat) in the light of
kulinarny 0 culinary, cookery
ekspoz|-ycja 2 exhibition, display; exposure <eksponować #expose|-tion
pierwsz|-eństwo 15 priority, right of way <pierwszy ~SFX:stwo
rozum|-owa|-nie 3 reasoning <rozumować ~NOM:vn
Aleksandra 353 a first name
anulować 12 to cancel, annul
z-|niż|-ka 1 discount, reduction <zniżyć ~NOM:ek #down|low
specjalizacja 2 specialisation
wróż|-ka 1 fairy; fortune-teller <wróżyć ~SFX:fem #tell fortunes
etycz|-ny 0 ethical <etyka ~ADJ:ny
konwój 94 convoy
zamożny 6 wealthy, well-off
s-|praw|-n|-ość 9 fitness, efficiency <sprawny ~SFX:osc
mistrz|-yni 212 champion, master (woman) <mistrz ~SFX:fem
w-|draż|-ać 7 to implement, to put into practice <wdrożyć =wdrożyć ~ASP:ipf #||keep …ing
zaćm|-ienie 3 eclipse <zaćmić ~NOM:vn
bałty|-cki 11 Baltic <Bałtyk ~ADJ:ski
u-|ciesz|-yć 180 to please, to delight; (się) to be glad <cieszyć =cieszyć ~ASP:pf
rów|-ieśnik 17 person of the same age, peer <równy #equal|the … one
są-|siad|-ka 1 neighbour (woman) <sąsiad ~SFX:fem
smród 69 stench <śmierdzieć
blisk|-ość 9 closeness <bliski ~SFX:osc
jutrz|-ejszy 138 tomorrow’s <jutro #|of …
patent 8 patent; (informal) clever trick
pudło 113 box; (at shooting) a miss
u-|pamięt|-n|-ić 39 to commemorate <pamiętny =upamiętniać ~VRB:ić #make
tablet 391 tablet (the computer)
razić 348 to dazzle; to offend, to jar
faszysta 42 fascist
migrant 44 migrant
ołów|-ek 19 pencil <ołów #|thing
eliminować 12 to eliminate, to get rid of =wyeliminować
hańba 5 disgrace, shame
socjologia 2 sociology
wy-|kopać 182 to dig up, to dig out <kopać =wykopywać #out
od-|twarzać 7 to recreate, to restore; to play back <odtworzyć =odtworzyć ~ASP:ipf
prze-|wieźć 270 to transport <wieźć =przewozić #across
garnek 19 pot, saucepan
molestować 225 to harass, molest
antybiotyk 13 antibiotic
sztucz|-ka 1 trick <sztuka ~DIM:fn
Wilno 15 Vilnius
do-|jrza|-ł|-ość 9 maturity <dojrzały ~SFX:osc
mal|-eć 424 to grow smaller, to dwindle <mały =zmaleć ~VRB:eć
piąt|-k|-owy 0 Friday <piątek ~ADJ:owy
macica 24 womb, uterus
kaloria 2 calorie
w-|kracz|-ać 18 to enter, to march in, to step in <wkroczyć =wkroczyć ~ASP:ipf #||keep …ing
seks|-ualn|-ość 9 sexuality <seksualny ~SFX:osc
pogod|-owy 0 weather- <pogoda ~ADJ:owy
smażyć 299 to fry =usmażyć
kapital|-izm 4 capitalism <kapitał ~INTL:ista
paskudny 6 nasty, ugly
cywiliz|-ować 103 to civilise <cywilizacja ~VRB:ować #civilisation
u-|dokument|-ować 10 to document <dokumentować =dokumentować ~ASP:pf
piknik 13 picnic
tyczyć 373 (się) to concern, be about (bookish)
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
prze-|gapić 41 to miss, to overlook <gapić =przegapiać #past
s-|konstruować 10 to construct <konstruować =konstruować ~ASP:pf
z-|łudz|-enie 3 illusion <łudzić ~NOM:vn #done
harmonia 2 harmony; accordion
ssać 857 to suck
u-|spokaj|-ać 18 to calm (down); (się) to calm down <uspokoić =uspokoić ~ASP:ipf #||keep …ing
kwartał 37 quarter (of a year)
irań|-ski 11 Iranian <Iran ~ADJ:ski
ekspansja 2 expansion
o-|żyw|-ić 41 to bring to life, liven up <żywy =ożywiać ~VRB:ić #make
zazdrość 9 envy, jealousy
rat|-ownik 17 rescuer, lifeguard <ratować ~SFX:nik
republikanin 209 Republican
głoś|-nik 16 loudspeaker <głośny ~SFX:nik
kolczyk 16 earring
drzew|-ko 57 small tree <drzewo ~DIM:fn
wier|-n|-ość 9 faithfulness, loyalty <wierny ~SFX:osc
prywatyz|-acja 2 privatisation <prywatyzować ~INTL:cja
irlandz|-ki 11 Irish <Irlandia ~ADJ:ski
mózg|-owy 0 brain, cerebral <mózg ~ADJ:owy
ogniwo 15 link (of a chain); cell (solar)
zbaw|-ienie 3 salvation <zbawić ~NOM:vn
nuda 34 boredom; bore (a person)
pierwiast|-ek 19 (chemical) element; root (in mathematics) <pierwszy #first|thing
księż|-na 144 princess, duchess (a prince’s wife) <książę #prince|female
koncentr|-acja 2 concentration <koncentrować ~INTL:cja
wydoby|-wać 7 to extract, to get out; to mine; (się) to get out, to come out (of: z) <wydobyć =wydobyć ~ASP:ipf #|keep …ing
deszcz|-owy 0 rainy, rain <deszcz ~ADJ:owy
potom|-stwo 15 offspring <potomek ~SFX:stwo
hrabia 616 count (nobleman)
truc|-izna 112 poison <truć #|(noun)
roz-|mów|-ca 43 the person one is talking to <rozmowa ~SFX:agent
parter 26 ground floor
po-|ży|-tek 23 benefit, use <żyć ~NOM:ek #(faded)|live
od-|nawi|-alny 0 renewable <odnawiać ~ADJ:alny
o-|krąż|-enie 3 lap <okrążyć ~NOM:vn
widmo 15 spectre, ghost; spectrum
stos|-owny 6 appropriate, suitable <stosować ~ADJ:ny #fit
strzela|-nina 5 shooting, gunfight <strzelać #|(noun)
suwerenn|-ość 9 sovereignty <suwerenny ~SFX:osc
stabiliz|-acja 2 stability, stabilisation <stabilizować ~INTL:cja
motto 133 motto
co|dzien|-n|-ość 9 everyday life <codzienny ~SFX:osc #every|day
krzew 4 shrub
po-|wrot|-ny 0 return (as in return ticket) <powrót ~ADJ:ny #|return
płótno 756 canvas, linen
karton 4 cardboard; carton
szczer|-ość 9 sincerity, honesty <szczery ~SFX:osc
laser 51 laser
prze-|wod|-ni 56 guiding, leading (theme) <przewodzić #through|lead|(adjective)
pomarańcza 163 orange (the fruit)
nie-|jasny 152 unclear <jasny ~ADJ:neg #not|clear
jad 30 venom, poison
piorun 64 thunderbolt, lightning
siać 835 to sow, to spread =posiać
głuchy 311 deaf; dull (of a sound)
limuzyna 5 limousine
Zofia 2 a first name
pornografia 2 pornography
Chopin 58 Chopin
łap|-ówka 1 bribe <łapa
w-|ciel|-ić 47 to incorporate; (się) to play (a role) <ciało =wcielać #in||(verb)
grzbiet 8 back (of an animal); ridge; spine (of a book)
proto-|typ 4 prototype <typ #first
nie-|win|-n|-ość 9 innocence <niewinny ~SFX:osc
tka|-nina 5 fabric <tkać #|(noun)
po-|śpiech 73 hurry, haste <pospieszyć #(faded)|hurry
dwieście 575 two hundred
autyzm 4 autism
pod-|karpac|-ki 11 of the Podkarpacie region (in the south-east) ~ADJ:ski #at the foot of|Carpathians
s-|kryt|-yk|-ować 10 to criticise <krytykować =krytykować ~ASP:pf
dżungla 2 jungle
wredny 6 mean, nasty (informal)
żreć 1026 to scoff, to gobble; to eat (of animals) =zeżreć
po-|wiad|-om|-ić 41 to notify, to inform <wiadomy =powiadamiać ~VRB:ić #make
przy-|tom|-n|-ość 9 consciousness <przytomny ~SFX:osc
wy-|lecieć 162 to fly out, take off; to get fired (informal) <lecieć =wylatywać #out
komandor 29 captain (in the navy)
podły 145 mean, vile; foul, wretched
wy-|równ|-ać 33 to level, to even out; to equalise <równać =wyrównywać #to the end
inger|-encja 2 interference, intervention <ingerować ~INTL:cja
tapeta 20 wallpaper
truskawka 1 strawberry
kapusta 234 cabbage
egzotyczny 6 exotic
patron|-at 8 patronage, auspices <patron #|(noun)
pianino 15 (upright) piano
norm|-aln|-ość 9 normality <normalny ~SFX:osc
prze-|liczyć 14 to count (over); to convert (money); (się) to miscalculate <liczyć =przeliczać #over
kompozytor 29 composer <komponować
figur|-ka 1 figurine <figura ~DIM:fn
azyl 55 asylum
kontrast 88 contrast
bransolet|-ka 1 bracelet <bransoleta ~DIM:fn
fundament|-alny 0 fundamental <fundament ~INTL:alny
sokół 472 falcon
pchać 7 to push; (się) to push one’s way in, to push and shove =pchnąć
pośrednik 17 middleman, agent
czaić 546 (się) to lurk, to lie in wait; to get it, to understand (informal)
z-|burz|-yć 14 to demolish, to destroy <burzyć =burzyć ~ASP:pf
kp|-ina 5 mockery, a joke <kpić #|(noun)
historyj|-ka 1 short story, anecdote <historia ~DIM:fn #story
piana 5 foam
Mazowsze 92 Mazovia (the region around Warsaw)
dział|-acz|-ka 1 activist (a woman) <działacz ~SFX:fem
wy-|dłuż|-yć 14 to lengthen, extend; (się) to get longer <długi =wydłużać ~VRB:ić #out
handl|-arz 35 dealer, trader <handel ~SFX:arz
zachodni|-o-|pomorski 11 West Pomeranian <pomorski ~CMP:compound #west||Pomeranian
nie-|po-|wodz|-enie 3 failure <powodzenie ~ADJ:neg
sekretar|-ka 1 secretary (woman); (automatyczna) answering machine <sekretarz ~SFX:fem
zieleń 120 green; greenery <zielony
kreacja 2 creation; outfit
za-|wołać 33 to call, to shout <wołać =wołać ~ASP:pf
wy-|skak|-iwać 278 to jump out, to pop out; to pop up <wyskoczyć =wyskoczyć ~ASP:ipf
pasażer|-ski 11 passenger <pasażer ~ADJ:ski
wy-|ruszać 131 to set off, to set out <wyruszyć =wyruszyć ~ASP:ipf
dup|-ek 223 arsehole, jerk (vulgar) <dupa #|one who
wywierać 7 to exert (influence, pressure) =wywrzeć
oblężenie 3 siege
Rzymianin 151 Roman
z-|integrować 10 to integrate <integrować =integrować ~ASP:pf
inspekcja 2 inspection
wice-|premier 29 deputy prime minister <premier #deputy
idiot|-yczny 6 idiotic <idiota ~INTL:yczny
instancja 2 level (of a court or office), authority
ryb|-ak 17 fisherman <ryba ~SFX:agent
po-|wiek|-a 22 eyelid <wieko #over|lid
tona 5 tonne, ton
Mołdawia 2 Moldova
traw|-nik 16 lawn <trawa ~SFX:nik
trzynaście 161 thirteen
spryt|-ny 6 clever, cunning <spryt ~ADJ:ny
od-|znacz|-enie 3 decoration, medal <odznaczyć ~NOM:vn
nad-|garst|-ek 19 wrist <garść #above|cupped hand|thing
chirurg|-iczny 0 surgical <chirurg ~INTL:yczny
wz-|bogac|-ić 70 to enrich; (się) to get rich <bogacić =wzbogacać #up
cytryna 5 lemon
słów|-ko 57 word (to learn), little word <słowo ~DIM:fn
czcionka 1 font, typeface
skarż|-yć 71 to sue; (się) to complain <skarga =zaskarżyć #|(verb)
z-|redukować 10 to reduce <redukować =redukować ~ASP:pf
instynkt 8 instinct
potępiać 7 to condemn <potępić =potępić
cel|-ować 12 to aim (at: w) <cel =wycelować ~VRB:ować
folia 2 plastic film, cling film; (metal) foil
na-|boż|-eństwo 15 church service <nabożny ~SFX:stwo #on|God
gum|-owy 0 rubber <guma ~ADJ:owy
baner 357 banner (advertising)
pedagog 190 educator, school counsellor
morał 37 moral (of a story)
koch|-an|-ka 1 lover (a woman), mistress <kochanek ~SFX:fem #love|…-ed|female
beton|-owy 0 concrete <beton ~ADJ:owy
katolic|-yzm 4 Catholicism <katolik ~INTL:ista
publicysta 42 journalist, commentator
ofensywa 5 offensive
skłaniać 18 to induce, to prompt, to persuade; (się) to be inclined, to lean (towards: do, ku) <skłonić =skłonić
cnota 374 virtue
synonim 4 synonym
adoptować 12 to adopt (a child, an animal) =zaadoptować
nie-|wid|-omy 0 blind <widzieć #||(adjective)
kłam|-ca 43 liar <kłamać ~SFX:agent
roz-|patr|-ywać 68 to consider, to examine (a matter) <patrzeć =rozpatrzyć ~ASP:ipf
u-|ścisk 13 hug, grip; handshake <ściskać #(faded)|squeeze
roz-|szerz|-ać 7 to widen, to extend, to expand; (się) to widen, to spread <rozszerzyć =rozszerzyć ~ASP:ipf #||keep …ing
rekin 66 shark
prze-|kl|-eństwo 15 swear word, curse <przekląć ~SFX:stwo
lokomotywa 5 locomotive, engine
Kosowo 648 Kosovo
estetyka 22 aesthetics, look
hokej 615 ice hockey
metafora 28 metaphor
bank|-ow|-ość 9 banking <bankowy ~SFX:osc
gwałcić 230 to rape =zgwałcić
nie-|odpowied|-ni 56 unsuitable, inappropriate <odpowiedni ~ADJ:neg
mord 30 murder
brednia 31 nonsense, rubbish
piękn|-ość 9 beauty (a woman); beauty <piękny ~SFX:osc
s-|pak|-ować 10 to pack, to wrap; (się) to pack one’s things <pakować =pakować ~ASP:pf
komplement 8 compliment
kryzys|-owy 0 crisis, emergency <kryzys ~ADJ:owy
parlamentarzysta 42 member of parliament <parlament
s-|chwytać 33 to catch, seize <chwytać =chwytać #done
przestępczy 21 criminal
przeklinać 18 to swear, curse =przekląć
wyzwolić 968 to liberate, to free, to release =wyzwalać
niemy 0 mute; silent (of a film)
nie-|wiary|god|-ny 0 unbelievable; unreliable <wiarygodny ~ADJ:neg
eko-|system 4 ecosystem <system #eco
złot|-ówka 1 one-zloty coin, a zloty <złoty
od-|najd|-ywać 68 to find, to track down, to recover; (się) to be found, to turn up; to find one’s feet <odnaleźć =odnaleźć ~ASP:ipf #back
bagaż|-nik 16 boot, trunk (of a car); roof rack <bagaż ~SFX:nik
czub|-ek 19 tip, top; (informal) nutcase <czub ~DIM:m
wy-|rastać 18 to grow, to grow up; to grow out (of: z) <wyrosnąć =wyrosnąć ~ASP:ipf
ponury 164 gloomy, grim
perski 11 Persian
wiadro 158 bucket
biur|-o-|krac|-ja 2 bureaucracy <biuro ~CMP:compound #||rule
nad-|u-|żywać 7 to abuse, misuse <nadużyć =nadużyć ~ASP:ipf #too much|(faded)|use
kielisz|-ek 19 glass (for wine, vodka) <kielich ~DIM:m
pękać 18 to burst, to crack, to split <pęknąć =pęknąć
soczew|-ka 1 lens <soczewica ~DIM:fn
bliźni|-ak 291 twin <bliźni #near|the … one
konkurować 46 to compete
s-|kurwy|syn 842 son of a bitch (vulgar) <kurwa #out of|whore|son
uprzejmy 6 polite, kind
wokalista 42 singer, vocalist
szlag 13 (only in curses) szlag by to trafił!: damn it!
apostoł 167 apostle
hasztag 13 hashtag
młyn 64 mill
skrzypce 840 violin
glob 4 globe, the Earth
s-|po-|gląda|-ć 18 to look, to glance (at: na) =spojrzeć #(faded)
o-|zdobić 738 to decorate, to adorn <zdobić =zdobić ~ASP:pf
chrzest|-ny 0 god- (as in godfather) <chrzest ~ADJ:ny
nie-|szczęśliwy 0 unhappy, unfortunate <szczęśliwy ~ADJ:neg
poziom|-y 0 horizontal <poziom
larwa 5 larva
wy-|cof|-ywać 68 to withdraw, to pull out; (się) to pull out, to back out (of: z) <wycofać =wycofać ~ASP:ipf
darow|-izna 112 donation <darować #|(noun)
immunitet 8 immunity (from the law)
u-|rosnąć 487 to grow, to rise, to increase <rosnąć =rosnąć ~ASP:pf
gwóźdź 612 nail (for a hammer)
Jerozolima 5 Jerusalem
zadowol|-enie 3 satisfaction <zadowolić ~NOM:vn
iskra 314 spark
mnożyć 695 to multiply; (się) to multiply, to breed =pomnożyć
mają|-tk|-owy 0 property, financial <majątek ~ADJ:owy
wy-|czyn 4 feat, exploit <czyn
Estonia 2 Estonia
minut|-owy 0 minute (as in minute hand) <minuta ~ADJ:owy
Hiszpan 376 Spaniard <Hiszpania
narzeczona 144 fiancée
na-|szyj|-nik 16 necklace <szyja ~SFX:nik #on|neck
przewodnictwo 15 chairmanship, leadership
symulacja 2 simulation
faszyzm 4 fascism
empatia 2 empathy
wąs 64 moustache (often plural: wąsy); whisker
wiel|-o-|ryb 66 whale <ryba ~CMP:compound #great||fish
fikcja 2 fiction
teologia 2 theology
o-|słab|-ienie 3 weakness, weakening <osłabić ~NOM:vn
apetyt 8 appetite
tłumić 159 to suppress, to stifle, to muffle =stłumić
Cygan 376 Gypsy (the politer word is Rom)
krzak 653 bush
kapela 80 band (rock, folk)
fraza 5 phrase
jedn|-o-|czes|-ny 152 simultaneous <czas ~CMP:compound #one||time
ster 26 rudder, helm
gęst|-ość 9 density <gęsty ~SFX:osc
boj|-ownik 17 fighter (for a cause) <bój ~SFX:nik
humanitarny 6 humanitarian
fabul|-arny 0 with a plot; (film fabularny) feature film <fabuła ~INTL:alny
u-|chronić 203 to protect, to save from <chronić #away
za-|mieszać 33 to stir, to mix; to involve (in: w) <mieszać =mieszać #done
panien|-ka 1 young lady; maiden <panna ~DIM:fn #young lady|little
rad|-ca 43 counsellor (radca prawny: legal adviser) <radzić ~SFX:agent
benzyn|-owy 0 petrol, of petrol <benzyna ~ADJ:owy
grafik 17 graphic designer <grafika
nie-|zadowol|-ony 45 dissatisfied, displeased <zadowolony ~ADJ:neg
kuchen|-ny 0 kitchen (as in kitchen table) <kuchnia ~ADJ:ny
now|-o-|jor|-ski 11 New York ~CMP:compound #New||York
pod-|po-|wiadać 25 to prompt, to suggest <podpowiedzieć =podpowiedzieć ~ASP:ipf
za-|wiad|-om|-ienie 3 notice, notification <zawiadomić ~NOM:vn
rys 4 feature, trait; outline
przystań 120 harbour, marina; haven
właśc|-iciel|-ka 1 owner (a woman) <właściciel ~SFX:fem
za-|wod|-nicz|-ka 1 player, competitor (a woman) <zawodnik ~SFX:fem
milion|-er 29 millionaire <milion #|one who
z-|łoż|-e 447 deposit (of ore, gas) <złożyć #together|lay
prze-|czu|-cie 32 premonition, hunch <przeczuć ~NOM:vn
legalizacja 2 legalisation
burger 363 burger
syrena 5 mermaid; siren
o-|brzeż|-e 92 edge, outskirts <brzeg
prze-|kształc|-enie 3 transformation <przekształcić ~NOM:vn
powódź 319 flood
z-|rywać 7 to tear off; to pick; to break up (with: z); (się) to jump up; to snap, to come off; to spring up (of a wind) <zerwać =zerwać ~ASP:ipf
jezd|-nia 31 roadway, carriageway <jeździć ~SFX:place #drive
Kopenhaga 49 Copenhagen
iryt|-ujący 21 irritating <irytować ~PART:acy
szkielet 8 skeleton
za-|gospodar|-ować 10 to put to use, to develop (land) <gospodarować =zagospodarowywać #over|manager
kon|-ny 0 horse, mounted <koń ~ADJ:ny
skandynaw|-ski 11 Scandinavian <Skandynawia ~ADJ:ski
kolegium 52 college; panel, board
święt|-ość 9 holiness; sacred thing <święty ~SFX:osc
toleranc|-yjny 0 tolerant <tolerancja ~INTL:yjny
akadem|-ik 16 student hall of residence <akademia #|(noun)
wybaczać 18 to forgive, to excuse <wybaczyć =wybaczyć
za-|por|-a 200 dam; barrier ~NOM:zero #shut|push
pub 4 pub
żyw|-ot 149 life (literary) <żyć
malina 5 raspberry
sło|-ik 16 jar <słój ~DIM:m
u-|po-|rząd|-k|-ować 10 to tidy, to put in order <porządkować =porządkować ~ASP:pf
alergia 2 allergy
zadowolić 47 to satisfy, to please; (się) to make do, to content oneself (with: INS) =zadowalać
intymny 6 intimate
pięta 20 heel
lakier 26 varnish, lacquer; (do włosów) hairspray
idiot|-ka 1 idiot (a woman) <idiota ~SFX:fem
mazurek 683 mazurka (a dance); flat Easter cake with icing
ws-|pomóc 948 to support, to aid <pomóc =wspomagać #up
z-|mierzch 73 dusk, twilight <zmierzchać #done|dark
u-|walniać 7 to free, to release; (się) to free oneself, to get rid (of: od) <uwolnić =uwolnić ~ASP:ipf #make|free
wież|-owiec 143 tower block, high-rise <wieża
wy-|lot 8 departure (by air); outlet, end (of a street) <wylecieć ~NOM:zero
harmonogram 4 timetable, schedule
u-|świadam|-iać 7 to make aware; (sobie) to realise <uświadomić =uświadomić ~ASP:ipf #||keep …ing
u-|ruch|-am|-iać 7 to start (up), to launch <uruchomić =uruchomić ~ASP:ipf #|||keep …ing
kresk|-ówka 1 cartoon <kreska ~SFX:owka #line|thing
po-|prac|-ować 93 to work for a while; to work on <pracować #a while
myśliw|-iec 143 fighter plane <myśliwy #hunter|the … one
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
trofeum 52 trophy
czad 30 carbon monoxide; (informal) something great: ale czad!, how cool!
chwyt 8 grip, hold; trick <chwycić
po-|chwał|-a 114 praise <pochwalić ~NOM:zero #done|praise
mięs|-ny 152 meat, made of meat <mięso ~ADJ:ny
siat|-k|-arz 35 volleyball player <siatka ~SFX:arz #net
rolka 1 roll; (rolki) inline skates
konstrukc|-yjny 0 construction, structural <konstrukcja ~INTL:yjny
ob-|ję|-t|-ość 9 volume, capacity <objąć ~SFX:osc #||…-ed
nawias 4 bracket
kulisa 5 (mostly plural, kulisy) the wings of a stage; (za kulisami) behind the scenes
karate 36 karate
wójt 282 head of a rural commune
dwu|tlen|-ek 23 dioxide <tlenek ~CMP:number #two|oxygen|(noun)
po-|dziel|-ać 7 to share (a view) <dzielić ~ASP:ipf #(faded)||keep …ing
wędrować 46 to wander, to hike =powędrować
misjon|-arz 35 missionary <misja ~SFX:arz
kosmita 100 alien, extraterrestrial <kosmos
handl|-ować 129 to trade in, to deal in <handel ~VRB:ować
chirurg|-ia 2 surgery (the field) <chirurg #|(noun)
roz-|licz|-enie 3 settlement (of accounts) <rozliczyć ~NOM:vn
dubbing 13 dubbing
dyżur 26 duty (one’s turn on duty)
wiatr|-ak 16 windmill; fan <wiatr #|thing
roz-|dziel|-cz|-ość 9 resolution (of a screen) <rozdzielczy #apart|divide|(adjective)|-ness
huragan 4 hurricane
manager 126 manager (also spelt menedżer)
paranoja 185 paranoia
wy-|prób|-ować 10 to try out, test <próbować #out
musical 55 musical (a show)
Słowianin 151 a Slav
z-|de-|nerw|-ować 10 to annoy, to upset; (się) to get upset <denerwować =denerwować #done
bark 13 shoulder
Etiopia 2 Ethiopia
masaż 85 massage
u-|rządzać 7 to furnish, to arrange, to organise; (się) to settle in, to set oneself up <urządzić =urządzić ~ASP:ipf #into shape|order
pełn|-o-|moc|-nik 17 plenipotentiary, representative <moc ~CMP:compound #full||power
nie-|cierp|-liw|-ość 9 impatience <niecierpliwy ~SFX:osc
klapa 5 flap, hatch; flop, failure
pamiąt|-k|-owy 0 commemorative, souvenir <pamiątka ~ADJ:owy
o-|gląd|-aln|-ość 9 viewing figures <oglądać ~SFX:osc #around|look|-able
s-|kasować 10 to validate (a ticket); to delete <kasować =kasować ~ASP:pf
belgij|-ski 11 Belgian <Belgia ~ADJ:ski
z-|wrot|-ny 6 return; returnable (butelka zwrotna); turning (punkt zwrotny: turning point); reflexive <zwrot ~ADJ:ny
sierżant 44 sergeant
traf|-ny 6 apt, accurate <trafić ~ADJ:ny
jagoda 105 bilberry, blueberry; berry
grawitacja 2 gravity
wyłonić 96 to select; (się) to emerge =wyłaniać
inform|-ator 29 informer, informant <informować #|one who
mineral|-ny 0 mineral <minerał ~ADJ:ny
s-|kierowa|-nie 3 referral <skierować ~NOM:vn
Malta 20 Malta
po-|mieścić 79 to hold, to accommodate, to fit <mieścić =mieścić #done
nie-|s-|kończ|-ony 45 infinite, endless <skończyć ~PART:ny #not|done|end
widel|-ec 231 fork <widły #|little
u-|czyn|-ek 23 deed <uczynić ~NOM:ek
po-|ścig 13 chase, pursuit <ścigać #after|chase
ląd|-owy 0 land (as in land forces) <ląd ~ADJ:owy
przyjaźn|-ić 805 (się) to be friends (with: z) <przyjaźń =zaprzyjaźnić #|(verb)
homofobia 2 homophobia
kwalifikac|-yjny 0 qualifying; (rozmowa kwalifikacyjna) job interview <kwalifikacja ~INTL:yjny
dziesięcio|leci|-e 67 decade; tenth anniversary <lato ~CMP:number #ten|years|(noun)
drastyczny 6 drastic; graphic, shocking (of scenes)
biur|-owy 0 office (as in office work) <biuro ~ADJ:owy
obiektyw 4 lens (of a camera)
manifest 88 manifesto
nie-|korzyst|-ny 0 unfavourable <korzystny ~ADJ:neg
gama 5 range; scale (in music)
paka 22 crate; (slang) gang, jail
skazić 118 to contaminate =skażać
po-|witać 33 to welcome, to greet <witać =witać ~ASP:pf
korespondent 44 correspondent
z-|wiast|-un 64 trailer (of a film); herald <zwiastować #(faded)|news|one who
po-|psuć 102 to break, spoil; (się) to break down, go bad <psuć =psuć #done
paradoks 4 paradox
o-|la|-ć 207 to ignore, to not bother with (slang) <lać =olewać #all over
raca 24 flare, rocket (a signal, a firework)
stok 13 slope
prze-|strasz|-yć 14 to frighten, to scare; (się) to get frightened <straszyć =straszyć ~ASP:pf
pukać 18 to knock (at a door) =zapukać
flora 28 flora
Syberia 2 Siberia
przy-|mierz|-e 92 alliance, covenant #to|peace
stopni|-owy 0 gradual <stopień ~ADJ:owy
arogancja 2 arrogance
nora 28 burrow; dump, hovel
nie-|spodziew|-any 0 unexpected <spodziewać #not|expect|…-ed
monarchia 2 monarchy
róż|-aniec 197 rosary <róża #rose|thing
patelnia 31 frying pan
za-|kład|-nik 17 hostage <zakład ~SFX:nik #beforehand|lay
wy-|do-|sta|-ć 489 to get out; (się) to get out <dostać =wydostawać #out
przy-|zwol|-enie 3 consent, permission (bookish; often silent) ~NOM:vn #to|allow|…-ing
farmer 29 farmer
chwil|-owy 0 momentary, temporary <chwila ~ADJ:owy
śpiew|-ak 17 singer <śpiewać ~SFX:agent
kwaś|-ny 6 sour <kwas ~ADJ:ny
skór|-ka 1 skin (of a fruit), peel, rind; crust <skóra ~DIM:fn
brzoza 247 birch
prze-|pełn|-ić 39 to overfill <pełny =przepełniać ~VRB:ić #too much
za-|pał 37 enthusiasm, zeal <zapalić ~NOM:zero
ład 30 order, harmony
star|-os|-two 15 district council offices (of a powiat) <starosta ~SFX:stwo
hol 55 hall, lobby; tow
kupon 4 coupon
nie-|śmiały 48 shy <śmiały ~ADJ:neg
skandal|-iczny 0 scandalous <skandal ~INTL:yczny
knajpa 5 pub, bar (informal)
za-|chwyt 8 delight, admiration <zachwycić #|grasp
hrab|-stwo 15 county <hrabia ~SFX:stwo
za-|tru|-cie 32 poisoning <zatruć ~NOM:vn
bat 149 whip
urazić 118 to offend, to hurt =urażać
apokalipsa 5 apocalypse
zwierz|-ęcy 21 animal <zwierzę #beast|of …
wid|-owisko 61 spectacle, show <widzieć #|(noun)
od-|dycha|-nie 3 breathing <oddychać ~NOM:vn
o-|słab|-ić 41 to weaken <słaby =osłabiać ~VRB:ić #make
alkohol|-ik 17 alcoholic <alkohol #|one who
wy-|szkol|-ić 47 to train, to instruct <szkolić =szkolić ~ASP:pf
islam|-ista 42 Islamist <islam ~INTL:ista
mundial 55 World Cup (in football)
whisky 309 whisky
prze-|do-|stać 344 (się) to get through <dostać =przedostawać #through
torturować 12 to torture
wywrzeć 281 to exert (influence, pressure) =wywierać
tygodni|-owy 0 weekly <tydzień ~ADJ:owy
aktu|-aln|-ość 9 being up to date; (aktualności) the news <aktualny ~SFX:osc
Bieszczady 75 the Bieszczady Mountains (far south-east)
po-|bud|-ka 1 wake-up call; motive <pobudzić ~NOM:ek #(faded)|wake|thing
u-|jś|-cie 32 mouth (of a river); outlet <ujść ~NOM:vn
kacz|-or 142 drake <kaczka #duck|male
kawaler 126 bachelor
przy-|kaz|-ać 451 to instruct, to enjoin (bookish) <kazać =przykazywać
minerał 37 mineral
aktor|-ski 11 acting, actor’s <aktor ~ADJ:ski
od-|ruch 73 reflex <ruch
łap|-ka 1 little paw; fly swatter; mousetrap <łapa ~DIM:fn #paw
wnucz|-ka 1 granddaughter <wnuk ~SFX:fem
harcerz 35 scout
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
u-|nie-|moż|-liw|-ić 41 to make impossible, to prevent <niemożliwy =uniemożliwiać ~VRB:ić #make|not
wy-|puszczać 7 to let out, to release; to drop <wypuścić =wypuścić ~ASP:ipf
Tajwan 4 Taiwan
spójny 6 coherent, consistent
lizać 672 to lick =polizać
o-|żen|-ić 96 to marry off; (się) to get married (of a man) <żenić =żenić ~ASP:pf
trząść 902 to shake; (się) to shiver, to tremble =zatrząść
znicz 59 candle for a grave
ochot|-nicz|-y 21 volunteer <ochotnik
za-|przyjaźn|-ić 39 (się) to make friends (with: z) <przyjaźnić =zaprzyjaźniać #starting
wy-|chowa|-wca 43 class teacher; educator <wychować ~SFX:agent #to the end|rear|one who
lojalny 6 loyal
kac 249 hangover
u-|rwać 130 to tear off; to break off; (się) to come off <rwać =urywać #off
prezydent|-ura 28 presidency <prezydent #|-ure
zaległ|-ość 9 something overdue; (plural) backlog <zaległy ~SFX:osc
u-|dar 26 stroke (medical) <uderzyć #(faded)|strike
spekulacja 2 speculation
bog|-ini 212 goddess <bóg ~SFX:fem #god|female
garst|-ka 1 a handful <garść ~DIM:fn
precyz|-yjny 6 precise <precyzja ~INTL:yjny
wata 20 cotton wool; (wata cukrowa) candyfloss
po-|równyw|-alny 0 comparable <porównywać ~ADJ:alny
chwytać 7 to grab; (się) to clutch, to grab hold (of: GEN, za) <chwycić =chwycić
wy-|prac|-ować 10 to work out, to develop <pracować =wypracowywać #out
odwet 8 retaliation
zabór 74 annexation; the part of Poland taken by Russia, Prussia or Austria (1772–1918)
świecz|-ka 1 candle (small) <świeca ~DIM:fn #candle
seans 186 showing (at a cinema); séance
hektar 51 hectare
pereł|-ka 1 little pearl, gem <perła ~DIM:fn
pień 271 trunk (of a tree)
stres|-ować 46 to stress somebody; (się) to be stressed, get worked up <stres =zestresować ~VRB:ować
szpilka 1 pin; stiletto heel
episkopat 8 the bishops of a country (as a body)
grob|-owiec 143 tomb <grób
orientować 87 to orientate; (się) to know about, to find one’s way around =zorientować
z-|u-|ży|-ć 102 to use up, to consume; to wear out; (się) to wear out, to get used up <użyć =zużywać #done|(faded)|use
u-|piec 343 to bake, to roast <piec =piec ~ASP:pf
lew|-ak 17 leftie (disparaging) <lewy #|the … one
most|-ek 431 small bridge; breastbone <most ~DIM:m
kandyd|-ować 46 to stand, run (for office) <kandydat ~VRB:ować #candidate
pielgrzym 53 pilgrim
Trój|miast|-o 372 the Tricity (Gdańsk, Gdynia and Sopot) <miasto ~CMP:number #three|town
cham|-ski 11 boorish, rude <cham ~ADJ:ski
lobby 36 lobby
w-|rodz|-ony 45 inborn, innate <rodzić ~PART:ny #in
nie-|pożądany 0 undesirable, unwanted ~ADJ:neg #not|desired
słynąć 846 to be famous (for: z)
zastanow|-ienie 3 reflection, thought <zastanowić ~NOM:vn
płytki 160 shallow
Wenecja 2 Venice
loteria 2 lottery
Genewa 5 Geneva
ferie 154 winter holidays (from school)
kaszel 630 cough
z-|mieszać 33 to mix; (się) to be taken aback <mieszać =mieszać #together
grzać 608 to heat, to warm; (się) to warm up, to get warm =ogrzać
fortepian 4 grand piano
u-|łatw|-ienie 3 convenience, help <ułatwić ~NOM:vn
tusz 62 ink; mascara (tusz do rzęs)
przyrząd 30 instrument, device
pieczęć 333 seal, stamp
o-|bud|-owa 95 casing, housing (of a device) <obudować #||(noun)
wyć 218 to howl =zawyć
tworz|-ywo 15 material; (sztuczne) plastic <tworzyć #create
ogrom 4 enormity, vastness
blues 148 blues (the music)
godło 113 emblem, coat of arms
tonąć 398 to drown; to sink (of a ship: zatonąć) =utonąć
książ|-k|-owy 0 book; bookish <książka ~ADJ:owy
przeciek 13 leak <przeciekać
druk|-arnia 305 printing house <drukować ~SFX:place
trądzik 13 acne
łacina 5 Latin
potrącić 70 to knock down (with a car); to deduct =potrącać
prze-|jawiać 7 to display, to manifest <przejawić =przejawić ~ASP:ipf
za-|ryzyk|-ować 81 to risk, to take a risk <ryzykować =ryzykować ~ASP:pf
jogurt 8 yoghurt
spostrzeż|-enie 3 observation <spostrzec ~NOM:vn
u-|chwycić 70 to grasp, to capture <chwycić #managing it
w-|tycz|-ka 1 plug; plug-in <wtykać ~NOM:ek #in|stick
klocek 19 block; (klocki) building bricks (a toy)
dziedziczyć 71 to inherit =odziedziczyć
rap|-er 29 rapper <rap #|one who
plaga 49 plague
gum|-ka 1 rubber, eraser; rubber band <guma ~DIM:fn
za-|chęt|-a 20 encouragement, incentive <zachęcić ~NOM:zero
rodz|-in|-ka 1 (little) family <rodzina ~DIM:fn
szesnaście 161 sixteen
kandydat|-ka 1 candidate (a woman) <kandydat ~SFX:fem
o-|rzec 730 to rule, to pronounce (in court) <rzec =orzekać #done
kakao 36 cocoa
o-|strzał 37 shelling, fire <ostrzelać ~NOM:zero #all over|shot
do-|żywoci|-e 67 life sentence <żywot #to the end of|life
protestant 44 Protestant (a man)
pokryw|-a 5 lid, cover <pokrywać
rzecz|-owy 0 matter-of-fact, to the point <rzecz ~ADJ:owy
austria|-cki 11 Austrian <Austria ~ADJ:ski
ob-|wod|-nica 24 ring road, bypass <obwód #||thing
fotograf|-ować 12 to photograph <fotografia =sfotografować ~VRB:ować
staj|-nia 31 stable (for horses) <stać ~SFX:place #stand
fontanna 5 fountain
głup|-ek 223 fool, idiot (informal) <głupi #|one who
nie-|do-|puszcz|-alny 0 unacceptable <dopuszczalny ~ADJ:neg #not|as far as|let go|-able
szynka 1 ham
anioł|-ek 355 little angel <anioł ~DIM:m
tabu 36 taboo
azot 8 nitrogen
na-|cisnąć 179 to press; to put pressure on <cisnąć =naciskać #onto
kolizja 2 collision, clash
stodoła 335 barn
gospod|-yni 212 housewife, hostess, landlady <gospodarz ~SFX:fem #host
u-|trudn|-ienie 3 difficulty, obstruction <utrudnić ~NOM:vn
podważać 7 to call into question, undermine; to prise up =podważyć
kampus 4 campus
now|-o-|rod|-ek 110 newborn baby <nowy ~CMP:compound #new||be born|one who
kanon 4 canon
s-|prost|-ać 99 to live up to, to cope with <prosty #(faded)|straight|(verb)
świn|-ka 1 little pig; mumps (the illness) <świnia ~DIM:fn
doskonal|-ić 192 to perfect, to improve <doskonały =udoskonalić ~VRB:ić #perfect|make
łono 15 womb, lap (literary)
bierny 6 passive
lama 5 llama
wy-|naleźć 955 to invent <znaleźć =wynajdować #out
u-|regul|-ować 10 to regulate, to adjust; to settle (a bill) <regulować =regulować ~ASP:pf
zasłaniać 7 to cover, to block (a view) <zasłonić =zasłonić
z-|bliż|-enie 3 close-up; rapprochement <zbliżyć ~NOM:vn
ciasny 150 tight, cramped
od-|cisk 13 print, imprint; corn (on a foot) <odcisnąć ~NOM:zero #off|press
opiek|-un|-ka 1 carer, babysitter (a woman) <opiekun ~SFX:fem
futro 158 fur, fur coat
odzwierciedlić 237 to reflect, to mirror =odzwierciedlać
metropolia 2 metropolis
człowiecz|-eństwo 15 humanity, being human <człowiek ~SFX:stwo
twór 74 creation, formation <tworzyć
filia 2 branch (of a library, a firm)
przy-|bliż|-yć 14 to bring closer; to explain, to outline; (się) to come closer <bliski =przybliżać ~VRB:ić #close
statuet|-ka 1 statuette <statua ~DIM:fn
interweniować 46 to intervene
sejm|-ik 13 regional assembly <sejm ~DIM:m
klawisz 59 key (of a keyboard or piano)
lamp|-ka 1 (small) lamp; glass (of wine) <lampa ~DIM:fn
równoległy 48 parallel
krążek 19 disc; puck; record
szampon 4 shampoo
przy-|by|-sz 804 newcomer, stranger <przybyć #arriving|be|one who
wy-|muszać 7 to force, to extort <wymusić =wymusić ~ASP:ipf
o-|burz|-ać 78 to outrage; (się) to be outraged <oburzyć =oburzyć ~ASP:ipf #||keep …ing
gnój 94 dung, manure; (rude, of a man) bastard <gnić
plantacja 2 plantation
smycz 72 lead, leash
prze-|kąs|-ka 1 snack, starter <przekąsić ~NOM:ek #a little|bite
czyst|-ka 1 purge <czysty #|thing
atut 8 asset, strong point; trump (in cards)
intelekt 8 intellect
cór|-eczka 1 little daughter, dear daughter <córka ~DIM:fn
dżem 4 jam
kowal 116 blacksmith
bikini 36 bikini
now|-ina 5 (piece of) news <nowy #|(noun)
z|martwych|w-|sta|-nie 3 resurrection <zmartwychwstać ~NOM:vn #from|the dead|up|stand
negocjować 12 to negotiate =wynegocjować
moc|-ar|-stwo 15 superpower, great power <mocarz ~SFX:stwo
puls 4 pulse
j|-eniec 233 prisoner of war <jąć #take|the … one
wy-|prac|-owa|-nie 3 essay, composition (school) <wypracować ~NOM:vn
przestarzały 48 outdated, obsolete <stary
Łotwa 5 Latvia
kamizelka 1 waistcoat, vest
po-|bawić 193 (się) to play (for a while) <bawić =bawić ~ASP:pf #a while|amuse
kumać 123 (slang) to get it, to understand
Hawaje 226 Hawaii
na-|ruszyć 14 to violate, breach; to disturb <ruszyć =naruszać #(faded)|touch, move
przy-|lecieć 162 to arrive by air, fly in <lecieć =przylatywać #arriving
alimenty 75 child support, alimony
wyniknąć 956 to result, to follow (from: z) =wynikać
przy-|puszcz|-enie 3 supposition, guess <przypuścić ~NOM:vn
chłodz|-ić 136 to cool, to chill <chłodny ~VRB:ić
sentyment 8 fondness, sentiment
życi|-o-|rys 4 CV; life story <życie ~CMP:compound #life||outline
slogan 4 slogan
z-|de-|nerwow|-any 0 upset, nervous, annoyed <zdenerwować ~PART:ny
zalogować 10 (się) to log in
nie-|z-|licz|-ony 45 countless <zliczyć ~ADJ:neg #not|done|count
po-|słusz|-eństwo 15 obedience <posłuszny ~SFX:stwo
okruc|-ieństwo 15 cruelty <okrutny ~SFX:stwo
Eurowizja 2 Eurovision (the song contest)
s-|pal|-iny 84 exhaust fumes <spalić #up|burn|(noun)
fantastyka 22 fantasy, science fiction
u-|gryźć 448 to bite (once) <gryźć =gryźć #off
sympat|-yk 17 sympathiser, supporter <sympatia #|one who
uczta 20 feast
z-|grup|-owa|-nie 3 training camp; grouping <zgrupować ~NOM:vn
klimatyzacja 2 air conditioning <klimat
stoł|-ek 19 stool <stół ~DIM:m
etykieta 20 label; etiquette
nie-|zadowol|-enie 3 dissatisfaction <zadowolenie ~ADJ:neg
o-|szacować 10 to estimate, to value <szacować =szacować ~ASP:pf
Podlasie 67 Podlasie (a region in the east)
tropikalny 0 tropical
konwersacja 2 conversation
u-|trudn|-ić 39 to make difficult, to hinder <trudny =utrudniać ~VRB:ić #make
łód|-ka 1 (small) boat <łódź ~DIM:fn
roz-|strzelać 33 to execute by firing squad <strzelać #apart
ewakuować 87 to evacuate; (się) to get out, to be evacuated
skórz|-any 0 leather <skóra #|(adjective)
fasola 2 beans
jeźdz|-iec 624 rider <jeździć ~SFX:agent
wy-|szukać 33 to find, to look up <szukać =wyszukiwać #out
egzystencja 2 existence
spoden|-ki 125 shorts <spodnie ~DIM:fn
u-|top|-ić 41 to drown, to sink; (się) to drown <topić =topić ~ASP:pf
władać 18 to rule; to have command of (a language)
specyfika 22 specific character
dyskurs 4 discourse
lok 16 curl, lock of hair
śruba 5 screw, bolt
wy-|trzyma|-ł|-ość 9 endurance, strength <wytrzymały ~SFX:osc
kruk 60 raven
apelacja 2 appeal (in court)
na-|pływ 4 inflow, influx <napłynąć ~NOM:zero
konsulat 8 consulate <konsul
komornik 17 bailiff
przy-|trafić 193 (się) to happen (to somebody), to come one’s way <trafić =przytrafiać #to somebody
iluzja 2 illusion
wy-|buchać 18 to explode, to erupt, to break out <wybuchnąć =wybuchnąć ~ASP:ipf
tama 5 dam
o-|późn|-ić 39 to delay, to hold up; (się) to be delayed, to be running late <późny =opóźniać ~VRB:ić #make
roz-|różn|-iać 7 to distinguish, tell apart <rozróżnić =rozróżnić ~ASP:ipf #||keep …ing
roz-|liczać 7 to settle (accounts); (się) to settle up <rozliczyć =rozliczyć ~ASP:ipf
o-|rzekać 7 to rule, to pronounce (in court) <orzec =orzec ~ASP:ipf
teści|-owa 144 mother-in-law <teść #|(noun)
od-|dal|-ać 18 to dismiss (a claim); (się) to move away <oddalić =oddalić ~ASP:ipf #||keep …ing
feminizm 4 feminism
nie-|prawidłow|-ość 9 irregularity <nieprawidłowy ~SFX:osc
ob-|staw|-iać 18 to bet on; to surround, line <stawiać #around
Cypr 26 Cyprus
roz-|mnażać 7 (się) to reproduce, breed <mnożyć =rozmnożyć #to many
ostrożny 6 careful
wróbel 470 sparrow
passa 5 run (of luck)
histeria 2 hysteria, hysterics
susz|-a 163 drought <suchy
dobr|-o-|wol|-ny 0 voluntary <wola ~CMP:compound #good||will
ilustrować 12 to illustrate =zilustrować
nie-|s-|kończ|-on|-ość 9 infinity <nieskończony ~SFX:osc
s-|płonąć 146 to burn down, to go up in flames <płonąć =płonąć ~ASP:pf
w-|puszczać 38 to let in, to admit <wpuścić =wpuścić ~ASP:ipf
wyrządzić 50 to do, cause (harm, damage) =wyrządzać
autograf 4 autograph
teraź|-n|-iejsz|-ość 9 the present <teraźniejszy ~SFX:osc #||of …
szew 879 seam; stitch <szyć
konkurent 44 competitor, rival
u-|zgodn|-ić 39 to agree on, settle <zgodny =uzgadniać ~VRB:ić #make|in agreement
gmach 73 large building, edifice
delfin 66 dolphin
derby 75 derby (a match between local rivals)
do-|wieść 389 to prove; to lead (as far as; rare) <wieść =dowodzić #as far as
za-|rys 4 outline <rysować #starting|draw
staruszka 1 old lady <stary
koordyn|-acja 2 coordination <koordynować ~INTL:cja
traf|-ienie 3 hit <trafić ~NOM:vn
determinacja 2 determination
łokieć 420 elbow
kasza 24 groats, buckwheat, barley (cooked grain)
rys|-ownik 17 illustrator, cartoonist <rysować ~SFX:nik
bęben 507 drum
rzygać 54 to puke (crude)
dziób 579 beak; (of a ship) bow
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
satyra 28 satire
zawór 74 valve
za-|strzec 303 to reserve, to stipulate; to block (a card) <strzec =zastrzegać #in advance
metodo|-logia 2 methodology <metoda ~INTL:yka
po-|gor|-sz|-enie 3 worsening <pogorszyć ~NOM:vn
czarodziej 378 wizard <czar
po-|czę|-cie 32 conception <począć ~NOM:vn
nocleg 13 a night’s lodging <noc
mrok 13 darkness, dusk
o-|zdob|-a 191 decoration <ozdobić ~NOM:zero
bawełna 5 cotton
skarpeta 20 sock
esej 62 essay
autorytarny 0 authoritarian
stanik 16 bra
taksówk|-arz 35 taxi driver <taksówka ~SFX:arz
muza 5 muse; music (slang)
rat|-ownicz|-y 21 rescue <ratownik
tele-|komunik|-acja 2 telecommunications <komunikacja ~INTL:cja #far|communicate
notes 4 notebook
repertuar 26 repertoire; what is on (at a cinema, a theatre)
kozioł 649 billy goat <koza
popiół 775 ash
obelga 49 insult
Szanghaj 62 Shanghai
od-|żyw|-ia|-nie 3 nutrition, diet <odżywiać ~NOM:vn
kret 215 mole (the animal)
po-|głos|-ka 1 rumour <głosić #here and there|voice|thing
otył|-ość 9 obesity <otyły ~SFX:osc
od-|palać 7 to start (an engine); to fire, to launch <odpalić =odpalić ~ASP:ipf #off|fire
wilgot|-n|-ość 9 humidity <wilgotny ~SFX:osc
perkusja 2 drums, drum kit
abstrakcyjny 0 abstract
zdobyw|-ca 43 conqueror; winner (of a prize) <zdobywać ~SFX:agent
elastyczny 6 elastic, flexible
przy-|tulać 7 to hug, to cuddle, to hold close; (się) to cuddle up (to: do) <przytulić =przytulić ~ASP:ipf
nie-|grzeczny 0 rude; naughty <grzeczny ~ADJ:neg
przeczyć 121 to deny, to contradict =zaprzeczyć
wy-|emitować 10 to emit; to broadcast; to issue (shares) <emitować =emitować ~ASP:pf
za-|ginię|-cie 32 disappearance <zaginąć ~NOM:vn
relikwia 2 relic
szeryf 58 sheriff
młot|-ek 19 hammer <młot ~DIM:m
kasta 234 caste
szwagier 883 brother-in-law
renta 20 pension (for people who cannot work: disability pension)
spaghetti 36 spaghetti
anty-|koncep|-cja 2 contraception <koncepcja ~INTL:cja #against|conceive
plon 4 crop, yield
Stambuł 37 Istanbul
uprzejm|-ość 9 politeness, courtesy <uprzejmy ~SFX:osc
orzech|-owy 0 nut; hazel <orzech ~ADJ:owy
chwycić 370 to grab; (się) to clutch, to grab hold (of: GEN, za) =chwytać
prze-|kl|-ęty 63 cursed, damned <przekląć ~PART:ny
prze-|szkodz|-ić 205 to get in the way, to prevent <szkodzić =przeszkadzać #across
hełm 4 helmet (a soldier’s)
nie-|realny 0 unreal, unrealistic <realny ~ADJ:neg
archiw|-alny 0 archive, archival <archiwum ~INTL:alny
socjolog 437 sociologist
wy-|po-|czyn|-ek 23 rest, recreation <wypocząć ~NOM:ek #to the end|(faded)|rest
nawóz 201 fertiliser, manure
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
wy-|płacić 70 to pay out; to withdraw (cash) <płacić =wypłacać #out
nie-|u-|czc|-iwy 0 dishonest, unfair <uczciwy ~ADJ:neg
z-|rzut 8 drop (zrzut ekranu: screenshot) <zrzucić ~NOM:zero
serwować 12 to serve (food, a ball) =zaserwować
s-|po-|czyn|-ek 23 rest, repose <spocząć ~NOM:ek #down|(faded)|rest
pacha 134 armpit
żebro 158 rib
siano 15 hay; (informal) money
ciecz 72 liquid
cisnąć 538 to press, to pinch
upoważnić 39 to authorise =upoważniać
podkład 30 base, foundation; sleeper (on a railway) <podkładać
prze-|budz|-enie 3 awakening <przebudzić ~NOM:vn
z-|różn|-ic|-owa|-nie 3 diversity <zróżnicować ~NOM:vn
ślimak 60 snail
szampan 147 champagne
grzebać 217 to rummage, to poke about; to bury =pogrzebać
po-|granicz|-e 92 borderland <granica ~NPFX:place #along|border|(noun)
Atlantyk 13 the Atlantic
szat|-nia 31 cloakroom; changing room <szata ~SFX:place
konfiguracja 2 configuration
s-|korumpować 10 to corrupt <korumpować =korumpować #done
apelac|-yjny 0 appeal (as in court of appeal) <apelacja ~INTL:yjny
tarapaty 75 trouble, a tight spot
kontener 51 container; skip (for rubbish)
doł|-ek 19 small hole; dimple <dół ~DIM:m #hole|little
kotlet 149 cutlet, chop
jelen|-i 56 deer’s <jeleń ~ADJ:animal #stag|of …
linij|-ka 1 ruler; line (of text) <linia ~DIM:fn
pochwa 248 vagina; sheath, scabbard
po-|rywać 7 to kidnap, to hijack; to sweep away; to tear <porwać =porwać ~ASP:ipf
mit|-o-|logia 2 mythology <mit ~CMP:compound #||study
kontrol|-er 29 inspector, controller <kontrola #|one who
parkiet 8 parquet; dance floor
Serb 58 Serb <Serbia
kon|-ina 5 horse meat <koń ~SFX:ina #horse|meat
joga 49 yoga
od-|now|-a 722 renewal, restoration <odnowić
czerwień 120 red, redness <czerwony
renowacja 2 renovation
imien|-iny 84 name day <imię #|(noun)
widocz|-n|-ość 9 visibility <widoczny ~SFX:osc
o-|cal|-enie 3 rescue, survival <ocalić ~NOM:vn
barykada 34 barricade
adekwatny 6 appropriate, matching
młodzieniec 430 young man, youth (bookish) <młody
szuflada 34 drawer
bułgar|-ski 11 Bulgarian <Bułgaria ~ADJ:ski
za-|owoc|-ować 93 to bear fruit, result (in: INS) <owocować =owocować ~VRB:ować #starting|fruit
wy-|kończ|-ony 45 exhausted, worn out (informal); finished <wykończyć ~PART:ny
na-|potk|-ać 33 to come across, encounter =napotykać #onto|bump into (old)|(verb)
narzeczony 45 fiancé; (narzeczona) fiancée
śmietana 5 cream, sour cream
bez-|cen|-ny 0 priceless <cena ~ADJ:ny
żenada 34 (informal) embarrassment, cringe
krewetka 1 prawn, shrimp
talia 2 waist; pack (of cards)
partyzant 44 partisan, guerrilla
w-|ciel|-enie 3 incarnation <wcielić ~NOM:vn
balet 8 ballet
przy-|sług|-a 49 favour (something done for someone) <przysłużyć #to|serve
s-|treszcz|-enie 3 summary <streścić ~NOM:vn
cynk 13 zinc; (informal) a tip-off
kalkulator 51 calculator
maleńki 11 tiny <mały
cham|-stwo 15 boorishness <cham ~SFX:stwo
moderator 29 moderator
zdesperowany 0 desperate
ospa 5 chickenpox (in full: ospa wietrzna); smallpox (ospa prawdziwa)
weterynarz 35 vet
wokal 55 vocals
śnież|-ny 0 snowy, snow <śnieg ~ADJ:ny
s-|pód|-nica 24 skirt <spód #||thing
męka 687 torment
kurek 19 tap; cock (of a gun)
iron|-iczny 0 ironic <ironia ~INTL:yczny
Gniezno 598 Gniezno (the first capital of Poland)
orgazm 4 orgasm
sznur 51 rope, string
za-|nie-|dba|-nie 3 neglect <zaniedbać ~NOM:vn
przy-|bliż|-enie 3 approximation <przybliżyć ~NOM:vn
aktor|-stwo 15 acting <aktor ~SFX:stwo
przy-|spieszać 7 to speed up, to accelerate; to bring forward <przyspieszyć =przyspieszyć ~ASP:ipf
edytować 87 to edit
pochłonąć 139 to absorb, engross; to swallow up =pochłaniać
po-|żąda|-nie 3 desire, lust <pożądać ~NOM:vn
hodować 12 to breed, to grow =wyhodować
ob-|darz|-yć 14 to bestow (on somebody), endow <darzyć =obdarzać #all over
sushi 36 sushi
praw|-o-|rząd|-n|-ość 9 the rule of law <praworządny ~SFX:osc
ćwierć 9 quarter, one fourth
mrówka 1 ant
z-|mrok 13 nightfall <mrok #done
przejrzysty 107 clear, transparent
przebacz|-enie 3 forgiveness <przebaczyć ~NOM:vn
zbroj|-a 185 armour (a suit of) #gear, armour
ewidencja 2 register, records
po-|kus|-a 5 temptation <kusić ~NOM:zero #(faded)|tempt
z-|dal|-ny 0 remote (as in remote work) <dal ~ADJ:ny #from|far
za-|o-|patrzyć 14 to supply, to provide, to equip (with: w) <opatrzyć =zaopatrywać #in advance
przeciw-|stawić 41 to set against, to contrast; (się) to oppose, to stand up to <stawić =przeciwstawiać
z-|łagodz|-ić 50 to soothe, ease <łagodzić =łagodzić #done
po-|krew|-ny 0 related, akin <krewny #along|blood|of …
szczupły 145 slim, slender
now|-o-|twor|-owy 0 cancerous, tumour <nowotwór ~ADJ:owy
jagielloński 11 Jagiellonian (a royal family; the university in Kraków)
osioł 734 donkey; ass, idiot
szal|-eniec 401 madman <szalony #mad|one who
konkret 8 hard fact, specific detail
bó|-stwo 15 deity <bóg ~SFX:stwo
śmiały 887 bold, daring
profil|-owy 0 profile (zdjęcie profilowe: profile picture) <profil ~ADJ:owy
dok 13 dock
Sztokholm 4 Stockholm
hamburger 363 hamburger
herba|t|-ka 1 (cup of) tea <herbata ~DIM:fn
bank|-ier 29 banker <bank #bank|one who
dojrzewa|-nie 3 puberty; ripening <dojrzewać ~NOM:vn
gimnastyka 22 gymnastics, exercise
śnież|-ka 1 snowball <śnieg ~SFX:owka #snow|thing
prze-|kształc|-ać 7 to transform, to convert, to turn (into: w); (się) to turn, to change (into: w) <przekształcić =przekształcić ~ASP:ipf #||keep …ing
nałóg 204 addiction, bad habit
komplikacja 2 complication
profilaktyka 22 prevention (of disease)
szkoc|-ki 11 Scottish <Szkocja ~ADJ:ski
obraz|-ować 12 to illustrate, show <obraz =zobrazować ~VRB:ować
potyczka 1 skirmish
po-|da|-ż 72 supply (in economics) <podać #to||(noun)
czu|-ły 128 tender; sensitive <czuć #|…-ed
po-|krzywdz|-ony 45 wronged; (the) injured party <pokrzywdzić ~PART:ny #done|harm
cerkiew 365 Orthodox church
arkusz 59 sheet (of paper)
rabin 53 rabbi
wiewiórka 1 squirrel
serdecz|-ny 6 warm, hearty <serce ~ADJ:ny
prze-|spać 800 to sleep through; (się) to have a sleep; to sleep (with: z; informal) <spać #through
po-|dyplom|-owy 0 postgraduate <dyplom ~ADJ:owy
zezwalać 86 to permit, to allow <zezwolić =zezwolić
drażnić 256 to irritate; to tease
wy-|płacać 7 to pay out; to withdraw (cash) <wypłacić =wypłacić ~ASP:ipf
ras|-ista 42 racist <rasa ~INTL:ista
argument|-acja 2 reasoning, arguments <argument ~INTL:cja
wokalistka 1 singer, vocalist (a woman)
rewanż 62 return match; return favour
za-|łapać 337 to catch on (informal) <łapać #(faded)
kogut 643 cockerel, rooster
rekompensata 20 compensation
aktyw|-ować 12 to activate <aktywny ~VRB:ić #active|make
nie-|wydol|-ność 9 failure (of an organ) #not|cope
ob-|ciążyć 14 to load, burden; to charge <ciążyć =obciążać #all over
pingwin 66 penguin
wściek|-ł|-ość 9 fury <wściekły ~SFX:osc
przewyższać 131 to exceed, surpass =przewyższyć
w-|skoczyć 108 to jump in, hop on <skoczyć =wskakiwać #in
nieustanny 0 incessant
u-|ży|-tecz|-n|-ość 9 usefulness, utility <użyteczny ~SFX:osc #(faded)|use
walor 26 merit, virtue (of a thing)
o-|mów|-ienie 3 discussion <omówić ~NOM:vn
po-|ciesz|-ać 18 to comfort, to console, to cheer up <pocieszyć =pocieszyć ~ASP:ipf #||keep …ing
bystry 295 sharp, quick-witted; swift (of a river)
królewna 198 princess, king’s daughter <król
skocz|-nia 31 ski jump (the hill) <skok ~SFX:place
trój|-ca 24 trinity #three|(noun)
mail|-owy 0 email (adres mailowy) <mail ~ADJ:owy
słon|-ko 57 sun; darling <słońce ~DIM:fn #sun|little
zanurzyć 14 to dip, immerse; (się) to dive, to go under =zanurzać
atrakc|-yjn|-ość 9 attractiveness <atrakcyjny ~SFX:osc
konsul 97 consul
przy-|słowi|-e 807 proverb <słowo #close by|word
za-|boleć 971 to hurt, to ache <boleć =boleć #starting
szyk 13 order, formation; style, chic
egzekwować 12 to enforce =wyegzekwować
po-|zdrow|-ić 181 to greet, to send regards to <zdrowy =pozdrawiać ~VRB:ić #(faded)
polec 450 to fall, be killed (in battle)
Holender 405 Dutchman
ziom 1005 mate, bro (slang)
sód 69 sodium
felieton 4 column (in a newspaper)
wy-|trwa|-ł|-ość 9 perseverance <wytrwały ~SFX:osc #to the end|last|that has …
za-|bój|-cz|-y 21 deadly, killer <zabójca #to death|a beating|one who|(adjective)
medytacja 2 meditation
luster|-ko 57 small mirror <lustro ~DIM:fn
pokora 200 humility
po-|lep|-sz|-yć 14 to improve; (się) to get better, to improve <lepszy =polepszać ~VRB:ić #make
s-|chud|-nąć 332 to lose weight <chudnąć =chudnąć ~ASP:pf
praw|-dz|-iw|-ość 9 truth, genuineness <prawdziwy ~SFX:osc
sosna 473 pine, pine tree
we-|jś|-ci|-owy 0 entrance, front (as in front door) <wejście ~ADJ:owy
Małopolska 22 Lesser Poland (the region around Kraków)
bankru|-ctwo 15 bankruptcy <bankrut ~SFX:stwo
nie-|widocz|-ny 0 not visible <widoczny ~ADJ:neg
do-|stosow|-ywać 68 to adapt, to adjust (to: do); (się) to adapt, to fit in (with: do) <dostosować =dostosować ~ASP:ipf
cesar|-stwo 15 empire <cesarz ~SFX:stwo
psychopata 100 psychopath
recykling 13 recycling
antysemityzm 4 anti-Semitism
od-|śwież|-yć 14 to refresh, freshen up; (się) to freshen up <świeży =odświeżać ~VRB:ić #again
drgać 78 to tremble, vibrate =drgnąć
scenarzysta 42 screenwriter <scenariusz
po-|chów|-ek 23 burial <pochować ~NOM:ek
nie-|zdrowy 0 unhealthy <zdrowy ~ADJ:neg
degradacja 2 degradation; demotion
znamię 277 birthmark; mark, stigma (bookish)
ekspresja 2 expression
szyld 30 shop sign, signboard
nie-|wiad|-om|-a 144 unknown (quantity) <niewiadomy
ucisk 13 pressure; oppression
wrota 945 gates (large)
kelner 29 waiter
po-|szerz|-ać 7 to widen, to broaden, to expand <poszerzyć =poszerzyć ~ASP:ipf #||keep …ing
gardzić 211 to despise =wzgardzić
dziedzic 101 heir; squire
guru 313 guru
s-|po-|krew|-n|-iony 45 related (by blood) <pokrewny ~PART:ny #together|along|blood|of …|…-ed
spontaniczny 0 spontaneous
prze-|słuchać 33 to question, to interrogate; to listen to <słuchać =przesłuchiwać #through
oznajmić 39 to announce, declare =oznajmiać
nie-|do-|rzecz|-ny 0 absurd, nonsensical <rzecz ~ADJ:ny #not|to|thing
w-|trącać 25 to throw in (a remark); (się) to interfere <wtrącić =wtrącić ~ASP:ipf
separ|-acja 2 separation (of a couple) <separować ~INTL:cja
z-|wołać 33 to call together, convene <wołać =zwoływać #together
prze-|wid|-ywa|-nie 3 prediction, forecast <przewidywać ~NOM:vn
pod-|wład|-ny 168 subordinate <władza ~NPFX:place #under|power|of …
głęb|-ia 31 depth, the deep <głęboki #|(noun)
kontakt|-owy 0 contact (as in contact lenses) <kontakt ~ADJ:owy
jeż 172 hedgehog
za-|klę|-cie 32 spell <zakląć ~NOM:vn
lok|-ator 29 tenant, resident <lokować #|one who
peron 4 platform (at a station)
gęś 397 goose
z-|nik|-omy 0 negligible, very small (of a chance, an amount) <znikać #||(adjective)
dreszcz 85 shiver
haker 29 hacker
labirynt 8 maze, labyrinth
inwigilacja 2 surveillance
kombinezon 4 overalls; space suit, wetsuit
nurk|-ować 46 to dive <nurek =zanurkować ~VRB:ować
utknąć 83 to get stuck
fach 73 trade, profession
stek 860 steak
szantaż 85 blackmail
nie-|prawd|-o-|podob|-ny 0 improbable, incredible <prawdopodobny ~ADJ:neg
ptasz|-ek 110 little bird; tick (the mark) <ptak ~DIM:m
czyt|-nik 16 reader (the device) <czytać ~SFX:nik
bak 16 petrol tank
roz-|puścić 79 to dissolve, melt (something); to let down (one’s hair); to spoil (a child); (się) to dissolve, melt <puścić =rozpuszczać #apart
prze-|pust|-ka 1 pass, permit <przepuścić ~NOM:ek
chc|-iw|-ość 9 greed <chciwy ~SFX:osc
przejażdż|-ka 1 ride, trip (for pleasure) <przejeżdżać ~NOM:ek
spektakularny 0 spectacular
s-|przeciw|-ić 183 (się) to oppose, to object to <przeciw =sprzeciwiać #make||(verb)
pazur 51 claw
s-|kopi|-ować 10 to copy <kopiować =kopiować ~ASP:pf
burta 20 side (of a ship)
bania 31 round vessel, bulge; (do bani) rubbish, no good (informal)
po-|jedna|-nie 3 reconciliation <pojednać ~NOM:vn
roz-|walać 18 to wreck, to smash, to knock down <rozwalić =rozwalić ~ASP:ipf
poker 142 poker (the card game)
w-|płacić 70 to pay in <płacić =wpłacać
kształc|-ić 230 to educate, train <kształt =wykształcić #|(verb)
współ|rzęd|-na 208 coordinate #co-|row|of …
rdzen|-ny 6 native, indigenous <rdzeń ~ADJ:ny
boks|-er 29 boxer <boks #|one who
po-|ślad|-ek 19 buttock <ślad #behind||thing
kryminał 37 crime novel, crime film; prison (informal)
z-|rujn|-ować 10 to ruin, wreck <rujnować =rujnować #done
wykraczać 18 to go beyond (poza)
olbrzym 53 giant
prezenter 29 presenter (TV, radio)
fuzja 2 merger, fusion
po-|grzebać 182 to bury; to poke about, to rummage <grzebać =grzebać ~ASP:pf #|bury; rummage
s-|płat|-a 20 repayment <spłacić ~NOM:zero
aluminium 52 aluminium
czworo 250 four (children, or a mixed group)
molestowanie 325 harassment, molestation
s-|kurcz 85 cramp; contraction <skurczyć ~NOM:zero #done|shrink
ob-|jawiać 18 to reveal; (się) to appear, show itself <objawić =objawić ~ASP:ipf
wers 4 line (of a poem)
Hel 55 Hel (a peninsula and town by the Baltic)
nazizm 4 Nazism
optym|-ist|-yczny 6 optimistic <optymista ~INTL:yczny
papryka 22 pepper (the vegetable); paprika
wizyt|-ówka 1 business card <wizyta ~SFX:owka #visit|thing
pędzić 136 to rush, to drive (cattle) =popędzić
krw|-aw|-ienie 3 bleeding <krwawić ~NOM:vn
próżny 6 vain; empty
po-|budzić 50 to stimulate <budzić =pobudzać #(faded)
alarm|-owy 0 emergency, alarm <alarm ~ADJ:owy
prać 791 to wash (clothes) =wyprać
nie-|toler|-ancja 2 intolerance <tolerancja ~ADJ:neg
od-|zysk|-iwać 109 to recover, to regain, to get back <odzyskać =odzyskać ~ASP:ipf
tchórz 101 coward
ryb|-a|-cki 11 fishing, fisherman’s <rybak ~ADJ:ski
od-|lecieć 162 to fly away, to take off <lecieć =odlatywać #away
recepcja 2 reception (desk)
roz-|myślać 25 to ponder <myśleć #in all directions
wiedźm|-in 53 witcher (in the books of Andrzej Sapkowski) <wiedźma #witch|one who
wy-|rywać 7 to pull out, to tear out, to snatch <wyrwać =wyrwać ~ASP:ipf
prze-|test|-ować 10 to test <testować =testować ~ASP:pf
z-|u-|żywać 7 to use up, to consume; to wear out; (się) to wear out, to get used up <zużyć =zużyć ~ASP:ipf #done|(faded)|use
ołów 729 lead (the metal)
strzał|-ka 1 arrow (the sign); dart <strzała ~DIM:fn
asfalt 8 asphalt
nie-|wy-|starcz|-ający 21 insufficient <wystarczający ~ADJ:neg
arsenał 37 arsenal
prestiż 85 prestige
nie-|sprawiedliw|-ość 9 injustice <niesprawiedliwy ~SFX:osc
nie-|miły 48 unpleasant <miły ~ADJ:neg
leś|-nictwo 15 forestry <las ~SFX:stwo
dynia 169 pumpkin
otwar|-t|-ość 9 openness <otwarty ~SFX:osc
nękać 7 to plague, harass
bliźn|-i 512 fellow man, neighbour (in the Bible) <bliski #near
kwalifikować 12 to qualify, to classify =zakwalifikować
u-|god|-a 105 settlement (out of court) <godzić ~NOM:zero #done|reconcile
do-|radz|-ić 386 to advise <radzić =doradzać #to someone
wierzchołek 19 top, peak; vertex <wierzch
sznur|-ek 19 string, cord <sznur ~DIM:m
chips 147 crisp, potato chip
za-|pan|-ować 81 to set in, to begin to reign; to get under control <panować #start
o-|strzec 303 to warn (of: przed) <strzec =ostrzegać #(faded)
toalet|-owy 0 toilet <toaleta ~ADJ:owy
za-|strzyk 13 injection <strzykać #in
atlas 4 atlas
nie-|wiedz|-a 163 ignorance <wiedza ~ADJ:neg
syndrom 4 syndrome
za-|rządz|-ić 50 to order, to decree <rządzić =zarządzać #done
ulubi|-eniec 233 favourite, pet <ulubiony #be fond of|one who
zanikać 18 to fade away, disappear =zaniknąć
drżeć 571 to tremble, to shiver =zadrżeć
estetycz|-ny 6 aesthetic, pleasing to the eye <estetyka ~ADJ:ny
za-|wieźć 270 to take, drive (to a place) <wieźć =zawozić #to a place
marynarz 35 sailor
Oslo 36 Oslo
bab|-eczka 1 cupcake, tartlet; woman, chick (informal) <babka ~DIM:fn
o-|świadcz|-ać 131 to declare; (się) to propose marriage (to) <oświadczyć =oświadczyć ~ASP:ipf #||keep …ing
za-|stęp|-stwo 15 substitution; stand-in <zastąpić ~SFX:stwo
kruch|-y 311 fragile, brittle; crumbly, crisp <kruszyć
folder 26 folder; brochure
ceramika 22 pottery, ceramics
pedagogika 22 pedagogy
akwarium 52 aquarium, fish tank
Luksemburg 16 Luxembourg
komin|-ek 19 fireplace <komin ~DIM:m
bukiet 8 bouquet
buz|-iak 60 kiss (informal) <buzia #|thing
kler 26 the clergy (often contemptuous)
prze-|lecieć 340 to fly over, to fly past <lecieć =przelatywać #across
u-|dusić 98 to strangle; (się) to suffocate <dusić =dusić ~ASP:pf
gospodar|-ować 46 to manage, to run (a farm) <gospodarz ~VRB:ować
zdechnąć 166 to die (of an animal) =zdychać
do-|płat|-a 20 extra charge; subsidy <dopłacić ~NOM:zero
tajski 11 Thai
kawaleria 2 cavalry
ekspres 4 coffee machine; express (train)
rubel 470 rouble
kanaliz|-acja 2 sewers, plumbing <kanał ~INTL:cja
bocz|-ek 23 bacon <bok ~DIM:m
przy-|wiąza|-nie 3 attachment <przywiązać ~NOM:vn
s-|puścić 79 to lower, drop; to let out; to flush <puścić =spuszczać #down
hipokryta 100 hypocrite
wyśmienity 117 excellent, exquisite
w-|płat|-a 20 payment (into an account) <wpłacić #in
wiad|-omy 0 known, certain <wiedzieć #|(adjective)
nie-|świadomy 0 unaware, unconscious <świadomy ~ADJ:neg
wy-|gna|-nie 3 exile, banishment <wygnać ~NOM:vn #|drive, chase
cło 113 customs duty
precedens 4 precedent
elektr|-yka 22 the electrics, wiring; electrical engineering <elektryk ~INTL:yka #electric
łopata 20 shovel, spade
nie-|równy 0 uneven, unequal <równy ~ADJ:neg
sztorm 4 storm (at sea)
niebios|-a 244 the heavens <niebo
implementacja 2 implementation
za-|top|-ić 41 to sink (a ship); to flood; (się) to lose oneself, to become absorbed (in: w) <topić =zatapiać #over
u-|szanować 10 to respect; to look after (things) <szanować =szanować ~ASP:pf
oliw|-ka 1 olive; baby oil <oliwa #olive|thing
bojkot 8 boycott
intelektualista 42 intellectual
import|-ować 12 to import <import ~VRB:ować
edytor 51 editor (a program for texts or pictures)
drabina 5 ladder
uporać 284 (się) to deal with, to cope with
umorzyć 206 to write off (a debt); to discontinue (proceedings) =umarzać
wy-|dźwięk 13 overall message, tone (of a text, an event) <dźwięk #out
czuj|-ny 6 watchful, vigilant <czuć ~ADJ:ny
chorwac|-ki 11 Croatian <Chorwacja ~ADJ:ski
astronauta 100 astronaut
bogac|-ić 293 (się) to grow rich <bogaty =wzbogacić ~VRB:ić
siarka 1 sulphur
real|-izm 4 realism <realny ~INTL:ista
przełęcz 72 mountain pass
kosa 5 scythe; spit of sand
kort 8 (tennis) court
suweren 53 sovereign (whoever holds the power)
na-|wierzch|-nia 31 surface (of a road) <wierzch ~NPFX:place #on|top|(noun)
problematyczny 0 problematic <problem
grom 4 thunderbolt
orzesz|-ek 19 small nut, peanut <orzech ~DIM:m
równ|-ać 25 to level, to equate; (się) to equal <równy =zrównać #|(verb)
u-|za-|sad|-n|-iać 7 to justify, to give reasons for <uzasadnić =uzasadnić ~ASP:ipf #||||keep …ing
strajk|-ować 188 to be on strike <strajk =zastrajkować ~VRB:ować
u-|proszcz|-enie 3 simplification <uprościć ~NOM:vn
relaks 4 relaxation
współ-|za-|łoż|-yciel 116 co-founder <założyciel
cukr|-owy 0 sugar <cukier ~ADJ:owy
względ|-ny 0 relative <wzgląd ~ADJ:ny
dokument|-ować 12 to document <dokument =udokumentować ~VRB:ować
za-|nik 13 disappearance, loss (zanik pamięci: loss of memory) <zanikać ~NOM:zero #(faded)|fade
cent 215 cent
z-|jawić 183 (się) to turn up, to appear <jawić =zjawiać #done
wy-|prost|-ować 10 to straighten; (się) to straighten up <prostować =prostować #done|straight|make
encyklopedia 2 encyclopaedia
tęskn|-ota 20 longing, yearning (for: za) <tęsknić
karzeł 629 dwarf (offensive of a person)
o-|sądz|-ić 50 to judge <sądzić =osądzać #(faded)|judge|(verb)
dech 555 breath
Krzyż|-ak 17 Teutonic Knight <krzyż #cross|one with
ankiet|-owany 168 person polled, respondent <ankietować ~PART:ny #survey|…-ed
za-|palać 7 to light, to switch on; to have a smoke; (się) to catch fire; to come on (of a light) <zapalić =zapalić ~ASP:ipf #starting|burn
z-|nie-|chęc|-ić 70 to discourage; (się) to lose heart <niechęć =zniechęcać #make|not|willingness|(verb)
pion 4 vertical; department
pęknię|-cie 32 crack <pęknąć ~NOM:vn
ogrod|-owy 0 garden (as in garden chair) <ogród ~ADJ:owy
smuc|-ić 848 to sadden; (się) to be sad <smutny =zasmucić ~VRB:ić
roze-|jm 4 truce #|take
częstochow|-ski 11 of Częstochowa <Częstochowa ~ADJ:ski
artyleria 2 artillery
panda 34 panda
szajs 4 rubbish, junk (informal)
rzemiosło 823 craft, trade
nawigacja 2 navigation; satnav
novum 52 novelty
na-|ładować 10 to load; to charge (a battery); (się) to charge up, to be charged <ładować =ładować ~ASP:pf
grad 30 hail
budow|-niczy 522 builder <budować #build|one who
respondent 44 respondent (in a survey)
za-|cytować 10 to quote, to cite <cytować =cytować ~ASP:pf
równ|-o-|u-|prawn|-ienie 3 equal rights <uprawnienie ~CMP:compound #equal|||right
przy-|darz|-yć 82 (się) to happen (to somebody) <darzyć =przydarzać #to somebody
przy-|spiesz|-enie 3 acceleration <przyspieszyć ~NOM:vn
po-|ciesz|-yć 14 to comfort, to console, to cheer up <cieszyć =pocieszać #done
za-|świadcz|-enie 3 certificate <zaświadczyć ~NOM:vn
o-|sad|-nik 17 settler <osada ~SFX:nik
odnoś|-nik 16 reference, link <odnosić ~SFX:nik
materac 682 mattress
przywoływać 68 to call, summon; to bring to mind =przywołać
pionier 29 pioneer
ortografia 2 spelling
roz-|biór 74 partition (of a country: rozbiory Polski) <rozebrać ~NOM:zero
żniwo 15 harvest; toll
łowić 422 to catch, hunt; (ryby) to fish =złowić
obydwoje 257 both (a man and a woman)
par|-ówka 1 frankfurter, thin sausage <para #steam
z-|bocz|-e 92 slope, hillside <bok
billboard 30 billboard, hoarding
łazić 675 to traipse about; to climb, clamber
o-|cal|-eć 220 to survive, to be saved <cały #make||become
prze-|wijać 7 to rewind, to scroll; to change (a baby) <wić =przewinąć #over again
now|-o-|czes|-n|-ość 9 modernity <nowoczesny ~SFX:osc
po-|więk|-sz|-enie 3 enlargement <powiększyć ~NOM:vn
dyrektor|-ka 1 headmistress, director (a woman) <dyrektor ~SFX:fem
szop|-ka 1 nativity scene; farce <szopa ~DIM:fn
pycha 134 pride, conceit; (food) yum!
o-|lewać 38 to ignore, to not bother with (slang) <olać =olać ~ASP:ipf
alkohol|-owy 0 alcoholic (of a drink) <alkohol ~ADJ:owy
wrona 5 crow
u-|zbierać 33 to collect, to save up (a certain amount) <zbierać #managing it
zasypiać 25 to fall asleep <zasnąć =zasnąć
mal|-eństwo 15 little one, baby <mały ~SFX:stwo
nieoczekiwany 0 unexpected <oczekiwać
za-|dup|-ie 67 the back of beyond, the middle of nowhere (vulgar) <dupa ~NPFX:place #behind|arse|place
za-|pis|-ek 23 note, jotting <zapisać ~NOM:ek
Alaska 1 Alaska
proceder 26 (shady) business, practice
dziecin|-ny 6 childish; child’s <dziecko ~ADJ:ny
sam|-o-|bój|-ca 43 suicide (the person) <bić ~CMP:compound #self||killing
ekspertyza 5 expert’s report <ekspert
instalować 87 to install =zainstalować
s-|finans|-ować 10 to finance, to fund <finansować =finansować ~ASP:pf
sikać 78 to pee (informal)
lotos 4 lotus
fascynować 153 to fascinate; (się) to be fascinated =zafascynować
szturm 4 storming, assault
struna 5 string (of an instrument)
ś-|ciskać 7 to squeeze, to hug <ścisnąć =ścisnąć ~ASP:ipf
wy-|miot|-y 75 vomiting <wymiotować #out|throw
liturgia 2 liturgy
ząb|-ek 19 little tooth; clove (of garlic) <ząb ~DIM:m
prze-|słuch|-iwać 109 to question, to interrogate; to listen to <przesłuchać =przesłuchać ~ASP:ipf
delegat 44 delegate
antologia 2 anthology
s-|chron 4 shelter, bunker <schronić ~NOM:zero
kred|-ka 1 crayon, coloured pencil <kreda ~DIM:fn
rzadk|-ość 9 rarity <rzadki ~SFX:osc
filologia 2 the study of a language and its literature (filologia polska: Polish studies)
szariat 8 sharia
potas 4 potassium
dialekt 8 dialect
z-|motyw|-ować 10 to motivate; to justify <motywować =motywować ~ASP:pf
zbawiciel 116 saviour
prze-|analiz|-ować 10 to analyse <analizować =analizować ~ASP:pf
śródziemny 0 Mediterranean (lying in the middle of land) <ziemia
szal 137 shawl, scarf
ufo 36 UFO
karnawał 37 carnival
za-|kwater|-owa|-nie 3 accommodation <zakwaterować ~NOM:vn
banalny 6 trite, commonplace; trivial, very easy
spec 101 expert, ace (informal)
bunt|-ownik 17 rebel <bunt ~SFX:nik
pobudzać 7 to stimulate =pobudzić
maksimum 52 maximum
jedwab|-ny 0 silk, silky <jedwab ~ADJ:ny
krokodyl 262 crocodile
u-|prośc|-ić 79 to simplify <prosty =upraszczać ~VRB:ić #make
fauna 5 fauna, animals (of a region)
za-|czekać 99 to wait (for: na) <czekać #done
s-|późni|-ony 45 late, delayed <spóźnić ~PART:ny
szablon 4 template, stencil
za-|pak|-ować 10 to pack, wrap up <pakować =pakować #done
nietoperz 172 bat (the animal)
Bukareszt 8 Bucharest
osiemnaście 161 eighteen
roz-|mieszcz|-enie 3 distribution, layout <rozmieścić ~NOM:vn #around|place
po-|grom 4 pogrom; crushing defeat <pogromić #(faded)|thunder
symptom 4 symptom
tanc|-er|-ka 1 dancer (a woman) <tancerz ~SFX:fem
autentyczn|-ość 9 authenticity <autentyczny ~SFX:osc
admirał 167 admiral
gruźlica 24 tuberculosis
zwiedzić 50 to visit, to tour =zwiedzać
tuzin 64 dozen
ewidentny 0 evident, obvious
wy-|głasz|-ać 7 to deliver (a speech), to give (a talk) <wygłosić =wygłosić ~ASP:ipf #||keep …ing
przyzwoit|-ość 9 decency <przyzwoity ~SFX:osc
restrukturyzacja 2 restructuring
piach 73 sand (informal) <piasek
pół|kula 80 hemisphere <kula ~CMP:number #half|sphere
przy-|wołać 33 to call, summon; to bring to mind <wołać =przywoływać #to
o-|patrzyć 14 to dress (a wound) <patrzeć =opatrywać #all around
szyj|-ka 1 neck (of a bottle) <szyja ~DIM:fn
wy-|zdrow|-ieć 220 to recover, get well <zdrowieć =zdrowieć #to the end
dziur|-ka 1 a little hole <dziura ~DIM:fn
za-|meldować 10 to report; to register (an address); (się) to check in (at a hotel); to report (to somebody) <meldować =meldować ~ASP:pf
dyskoteka 22 disco
przed-|dzień 796 the day before, eve <dzień #before|day
dokładn|-ość 9 accuracy, precision <dokładny ~SFX:osc
roz-|liczyć 14 to settle (accounts); (się) to settle up <liczyć =rozliczać #apart
boj|-ówka 1 gang of thugs (political, or football fans); (bojówki) cargo trousers <bój
geometria 2 geometry
Azjat|-a 100 Asian (a man) <Azja
aglomeracja 2 conurbation, metropolitan area
ob-|liczyć 14 to calculate, work out <liczyć =obliczać #all around
nie-|zrozumia|-ły 48 incomprehensible <zrozumiały ~ADJ:neg
s-|chorz|-enie 3 ailment, condition <chory #done||(noun)
więzy 75 bonds, ties
marchew 418 carrot, carrots
za-|mroz|-ić 118 to freeze (something) <mrozić =zamrażać #all over
wizualizacja 2 visualisation
seksizm 4 sexism
góral 116 highlander <góra
pomysł|-o-|daw|-ca 43 originator (of an idea) <pomysł ~CMP:compound #idea||give
żab|-ka 1 little frog; breaststroke; Żabka, a chain of small shops <żaba ~DIM:fn #frog|little
absolwent|-ka 1 graduate (a woman) <absolwent ~SFX:fem
do-|skon|-ał|-ość 9 perfection <doskonały ~SFX:osc
admin 53 admin (of a website, informal)
kompetentny 6 competent
poprzedzić 50 to precede =poprzedzać
po-|gratulować 93 to congratulate <gratulować =gratulować ~ASP:pf
rozstrzygnię|-cie 32 decision, outcome <rozstrzygnąć ~NOM:vn
marudzić 320 to grumble, whine; to dawdle
elektr|-yczn|-ość 9 electricity <elektryczny ~SFX:osc
ulicz|-ka 1 lane, small street <ulica ~DIM:fn
pałka 1 club, truncheon
u-|mar|-ły 914 dead person <umrzeć ~PART:ly #away|die|that has …
przykr|-ość 9 distress, something unpleasant <przykry ~SFX:osc
spacer|-ować 46 to stroll, go for a walk <spacer ~VRB:ować
nalegać 25 to insist, press
mentalny 0 mental
wz-|rusz|-ający 21 moving, touching <wzruszać ~PART:acy
Bangladesz 62 Bangladesh
wał|-ek 19 roller; rolling pin <wał ~DIM:m #shaft, roller
chust|-eczka 1 tissue, handkerchief <chustka ~DIM:fn
do-|gonić 96 to catch up with <gonić =doganiać #as far as
Bałkany 75 the Balkans
obiec|-ujący 21 promising <obiecywać ~PART:acy
przy-|bliż|-ać 7 to bring closer; to explain, to outline; (się) to come closer <przybliżyć =przybliżyć ~ASP:ipf #||keep …ing
wy-|zw|-isko 61 insult, term of abuse <wyzwać #out|call|(noun)
jarmark 13 fair, market
nie-|stabilny 0 unstable <stabilny ~ADJ:neg
sło|-ny 843 salty <sól ~ADJ:ny #salt
kant 8 edge; swindle (informal)
demonstr|-ant 44 demonstrator, protester <demonstrować #|one who
wiecz|-n|-ość 9 eternity <wieczny ~SFX:osc
bruk 13 cobblestones, paving
śledź 318 herring
z-|wari|-ować 81 to go mad, go crazy <wariować =wariować #done|mad|(verb)
tytoń 909 tobacco
rozstrzygnąć 90 to settle, to decide, to resolve =rozstrzygać
Irland|-czyk 17 Irishman <Irlandia ~SFX:inhab
wróżyć 171 to tell fortunes; to bode =powróżyć
żar 26 glow, heat, embers
wy-|żyw|-ienie 3 board, food <wyżywić ~NOM:vn
s-|płacać 7 to pay off, to repay <spłacić =spłacić ~ASP:ipf
zamiłowanie 3 passion, fondness
muszla 316 shell; toilet bowl
o-|słab|-iać 7 to weaken <osłabić =osłabić ~ASP:ipf #||keep …ing
cał|-o-|kształt 8 the whole, the entirety <kształt ~CMP:compound #whole||shape
o-|kraść 727 to rob <kraść =okradać #all over
szpik 13 (bone) marrow
u-|sprawiedliw|-ić 41 to justify, to excuse; (się) to make excuses, to justify oneself <sprawiedliwy =usprawiedliwiać ~VRB:ić #make
szczekać 18 to bark =zaszczekać
bastion 4 bastion, stronghold
roz-|kwit 8 bloom, heyday <rozkwitnąć ~NOM:zero
wyprzeć 156 to oust; (się) to deny, disown =wypierać
wodza 163 command (pod wodzą: led by); (mostly plural) rein (na wodzy: in check)
wy-|daj|-ny 6 efficient, productive <wydać ~ADJ:ny
z-|martw|-ić 41 to worry, to upset <martwić =martwić ~ASP:pf
pielęgn|-acja 2 care (of skin, of plants), nursing <pielęgnować ~INTL:cja
niania 436 nanny, childminder
kol|-ec 231 thorn, spike <kłuć
o-|świecić 70 to enlighten; to light up <świecić =oświecać #all around
Litwin 53 Lithuanian (a man) <Litwa
za-|budowa|-nie 3 building, farm building <zabudować ~NOM:vn
sił|-owy 0 of strength, of force; using force <siła ~ADJ:owy
bogacz 35 rich man <bogaty
paluszek 19 small finger (of a child); pretzel stick; (paluszki rybne) fish fingers <palec
teleskop 4 telescope
słow|-ny 6 reliable, true to one’s word; verbal <słowo ~ADJ:ny
łykać 25 to gulp, swallow =łyknąć
o-|bron|-n|-ość 9 defence (of a country) <obronny ~SFX:osc
dziedziniec 197 courtyard
archipelag 13 archipelago
posesja 2 property (house and grounds)
wieniec 197 wreath
trzeźwy 6 sober; clear-headed
tlen|-ek 23 oxide <tlen #oxygen|(noun)
ananas 147 pineapple
wir 26 whirl, whirlpool
pol|-sk|-ość 9 Polishness <polski ~SFX:osc
darz|-yć 299 to hold in (trust, affection); literally to gift with <dar #|(verb)
o-|dziedzicz|-yć 14 to inherit <dziedziczyć =dziedziczyć #done|heir|(verb)
precyzja 2 precision
ewolu|-ować 46 to evolve <ewolucja ~VRB:ować
nacja 2 nation (bookish)
trzy|-dziest|-y 77 thirtieth <trzydzieści
desperacja 2 desperation
Albania 2 Albania
pochłaniać 7 to absorb, engross; to swallow up =pochłonąć
dzban 64 jug, pitcher
po-|chód 69 march, procession <chodzić #along|walk
nie-|obecny 0 absent <obecny ~ADJ:neg
świr 893 nutter, weirdo (slang)
ohydny 6 hideous, disgusting
pod-|kreśl|-enie 3 underlining; emphasis <podkreślić ~NOM:vn
wy-|stroić 965 to dress (somebody) up; (się) to dress up <stroić #out
bocian 66 stork
nie-|dobry 164 bad, not good <dobry ~ADJ:neg
dziewi|-ctwo 15 virginity <dziewica ~SFX:stwo
step 4 steppe
śmiert|-eln|-ość 9 mortality, death rate <śmiertelny ~SFX:osc
kielich 170 goblet, chalice
syrop 4 syrup
uparty 117 stubborn
toksyna 5 toxin
heroina 5 heroin
dyskryminować 225 to discriminate against
akapit 8 paragraph
s-|tycz|-n|-ość 9 contact <styczny ~SFX:osc
nie-|przyjaciel 707 enemy <przyjaciel ~ADJ:neg
przy-|ląd|-ek 19 cape (of land) <ląd #close by|land|(noun)
dureń 572 fool, idiot
żuć 218 to chew (gum)
rozstrzygać 7 to settle, to decide, to resolve <rozstrzygnąć =rozstrzygnąć
Dublin 64 Dublin
klap|-ka 1 small flap; flip-flop <klapa ~DIM:fn #flap|little
roz-|przestrzen|-ić 96 to spread; (się) to spread <przestrzeń =rozprzestrzeniać #outwards||(verb)
Alpy 84 the Alps
świateł|-ko 57 (little) light <światło ~DIM:fn
po-|modlić 772 (się) to pray <modlić =modlić ~ASP:pf
multimedia 323 multimedia
pokład|-owy 0 on-board <pokład ~ADJ:owy
festyn 4 fête, open-air party
hindus|-ki 11 Hindu; Indian <Hindus ~ADJ:ski
fałsz 62 falsehood
uciążliwy 40 burdensome, tiresome
łoś 421 elk, moose
lawina 5 avalanche
Skandynawia 2 Scandinavia
doping 13 cheering; doping
win|-o-|gron|-o 15 grape <wino ~CMP:compound #wine||cluster
plastyka 22 visual arts
przy-|łapać 182 to catch (in the act) <łapać #on
nagradzać 7 to reward, give a prize to <nagrodzić =nagrodzić
kon|-ik 60 little horse, pony <koń ~DIM:m
da|-tek 23 donation, contribution <dać ~NOM:ek
rum 4 rum
nie-|śmiert|-elny 0 immortal <śmiertelny ~ADJ:neg
win|-nica 24 vineyard <wino #|thing
roz-|głoś|-nia 31 radio station <rozgłosić ~SFX:place #to many|voice|place for
form|-aln|-ość 9 formality <formalny ~SFX:osc
izolować 12 to isolate; to insulate =odizolować
z-|szok|-ować 65 to shock <szokować =szokować #done
u-|baw 4 a good laugh, great fun (informal) <ubawić ~NOM:zero #done|amuse
prze-|różny 6 all kinds of <różny #very
numer|-ek 19 ticket with a number (in a queue) <numer ~DIM:m
baśń 504 fairy tale
segregacja 2 segregation; sorting
Hamburg 16 Hamburg
ws-|trząs|-nąć 179 to shake, to shock <trząść =wstrząsać #||(verb)
obrzydz|-enie 3 disgust <obrzydzić ~NOM:vn
brat|-anek 76 nephew (a brother’s son) <brat #|son of
z-|nienawidzić 240 to come to hate <nienawidzić =nienawidzić ~ASP:pf
s-|formuł|-ować 10 to formulate, to word <formułować =formułować ~ASP:pf
wy-|strasz|-yć 180 to frighten; (się) to get frightened <straszyć =straszyć #done
wy-|znacz|-nik 16 determinant, measure <wyznaczyć ~SFX:nik
gimnastycz|-ny 0 gymnastic, for gymnastics <gimnastyka ~ADJ:ny
s-|fałszować 10 to forge, falsify <fałszować =fałszować #done
z-|nie-|czul|-enie 3 anaesthetic <znieczulić ~NOM:vn
poufny 6 confidential
gad 310 reptile
zezwolić 457 to permit, to allow =zezwalać
plasować 153 (się) to rank, be placed
wz-|nies|-ienie 3 hill, rise <wznieść ~NOM:vn
nie-|uf|-n|-ość 9 distrust <nieufny ~SFX:osc
krw|-aw|-ić 261 to bleed <krwawy ~VRB:ić
za-|dziwi|-ający 21 amazing <zadziwiać ~PART:acy #done|surprise
grusz|-ka 1 pear <grusza ~DIM:fn
biust 88 bust, breasts
ocet 719 vinegar
prze-|dłuż|-ać 7 to extend, to prolong, to lengthen; (się) to be extended, to go on longer than planned <przedłużyć =przedłużyć ~ASP:ipf #||keep …ing
sześćdziesiąt 227 sixty
jedn|-o-|roż|-ec 620 unicorn ~CMP:compound #one||horn
tenis|-owy 0 tennis (as in tennis ball) <tenis ~ADJ:owy
miod|-owy 0 honey <miód ~ADJ:owy
przebyć 202 to cover (a distance), to go through =przebywać
kłopot|-liwy 40 awkward, troublesome <kłopot ~ADJ:liwy
osob|-ist|-ość 9 personage, celebrity <osobisty ~SFX:osc
powtórz|-enie 3 repetition <powtórzyć ~NOM:vn
ob-|liczać 7 to calculate, work out <obliczyć =obliczyć ~ASP:ipf
laguna 5 lagoon
obrączka 1 wedding ring
intens|-ywn|-ość 9 intensity <intensywny ~SFX:osc
o-|szal|-eć 141 to go mad, to go crazy (about: na punkcie) <szaleć =szaleć ~ASP:pf
aktual|-izować 12 to update <aktualny =zaktualizować ~VRB:ować
krzyż|-yk 16 little cross; hash sign; sharp (in music) <krzyż ~DIM:m
poniżać 7 to humiliate =poniżyć
skan 4 scan
proporcjon|-alny 0 proportional <proporcja ~INTL:alny
rzeź|-b|-ić 824 to sculpt, to carve <rzeźba =wyrzeźbić #||(verb)
ob-|ciążać 7 to load, burden; to charge <obciążyć =obciążyć ~ASP:ipf
wół 472 ox
nie-|form|-alny 0 informal <formalny ~ADJ:neg
po-|o-|gląd|-ać 99 to watch for a while <oglądać #a while
dziewięć|-dziesiąt|-y 63 ninetieth <dziewięćdziesiąt
s-|kojarzyć 14 to associate, to connect, to link; (się) to be associated, to make one think (of: z) <kojarzyć =kojarzyć ~ASP:pf
przezięb|-ienie 3 cold (the illness) <przeziębić ~NOM:vn
z-|mobilizować 10 to mobilise, to motivate <mobilizować =mobilizować ~ASP:pf
zdobycz 72 catch, prey; loot <zdobyć
ściema 5 hoax, a load of rubbish (slang)
ss|-ak 60 mammal <ssać #|thing
szach 222 check (in chess)
kajak 16 kayak
po-|rad|-nia 31 clinic, advice centre <poradzić ~SFX:place
gad|-ka 1 talk, chat (informal) <gadać ~NOM:ek
chłop|-czyk 187 little boy <chłopiec ~DIM:m #boy|little
o-|sądz|-ać 7 to judge <osądzić =osądzić ~ASP:ipf #(faded)|judge|keep …ing
za-|kopać 182 to bury <kopać =zakopywać #over
werdykt 8 verdict
za-|czerpnąć 90 to draw, to scoop; to take (a breath) <czerpać =zaczerpywać
funkcjon|-alny 0 functional <funkcja ~INTL:alny
czternaście 161 fourteen
paraf|-ianin 151 parishioner <parafia #|one who
rebelia 2 rebellion
zwierz|-ąt|-ko 57 little animal <zwierzę ~DIM:fn
siedemnaście 161 seventeen
western 4 western (the film)
cyn|-izm 4 cynicism <cyniczny ~INTL:ista
wapń 115 calcium
poc|-ić 758 (się) to sweat <pot =spocić #|(verb)
telefon|-ia 2 telephony <telefon #|(noun)
lajk 362 like (on social media)
sekret|-ny 6 secret <sekret ~ADJ:ny
ostatecz|-n|-ość 9 last resort; extreme <ostateczny ~SFX:osc #the last
sołtys 53 village head
sączyć 121 to sip; (się) to ooze
depozyt 8 deposit
ustaw|-o-|daw|-ca 43 legislator <ustawa ~CMP:compound #law||give
trzy|-na-|-st|-y 77 thirteenth <trzynaście
szminka 1 lipstick
u-|cisz|-yć 14 to silence, quieten; (się) to quieten down <cisza =uciszać #make||(verb)
rozpraszać 7 to scatter, to disperse; to distract; (się) to get distracted; to disperse, to scatter <rozproszyć =rozproszyć
cykl|-iczny 0 recurring, held at regular intervals <cykl ~INTL:yczny
dziwacz|-ny 6 bizarre, odd <dziwak ~ADJ:ny #odd person
fejk 174 a fake (slang)
szczot|-eczka 1 small brush; (do zębów) toothbrush <szczotka ~DIM:fn
prze-|szuk|-iwać 109 to search (a place) <przeszukać =przeszukać ~ASP:ipf
do-|słow|-ny 6 literal <słowo ~ADJ:ny #as far as
o-|chrzc|-ić 439 to baptise <chrzcić =chrzcić ~ASP:pf
z-|działać 119 to achieve, accomplish <działać #done
s-|tłumić 41 to suppress, to stifle, to muffle <tłumić =tłumić ~ASP:pf
z-|walcz|-yć 14 to overcome, to beat <walczyć =zwalczać #done
za-|ciekaw|-ić 41 to arouse interest <ciekawić =zaciekawiać
roz-|grzać 207 to warm (something) up; (się) to warm up <grzać =rozgrzewać #starting
śliw|-ka 1 plum <śliwa ~DIM:fn
kąp|-iel|-owy 0 bathing, bath <kąpiel ~ADJ:owy
łask|-awy 40 gracious, kind <łaska ~ADJ:aty #grace|full of …
apka 1 app (informal) <aplikacja
siostrz|-eniec 233 nephew (a sister’s son) <siostra #sister|son of
sini|-ak 174 bruise <siny #blue|thing
bezpodstawny 0 groundless <podstawa
z-|walić 47 to knock down; to put (the blame) on (informal); (się) to come crashing down, to collapse <walić =zwalać #down
za-|łam|-any 0 devastated, broken-hearted <załamać ~PART:ny
płat 336 slice, flake, lobe
tłok 16 crowd, crush; piston
nit|-ka 1 thread <nić ~DIM:fn
po-|dróż|-ny 168 traveller, passenger <podróż ~ADJ:ny
nie-|prawidłowy 0 incorrect, irregular <prawidłowy ~ADJ:neg
Grunwald 30 Grunwald (a village; the battle of 1410)
krąż|-enie 3 circulation <krążyć ~NOM:vn
prze-|skoczyć 108 to jump over; to skip <skoczyć =przeskakiwać #over
sarkastyczny 0 sarcastic
stoczyć 14 to fight (a battle); (się) to roll down, go downhill =staczać
plaster 189 sticking plaster; slice
pał|-eczka 1 chopstick; drumstick; baton <pałka ~DIM:fn
dystrybutor 51 petrol pump; dispenser; distributor (a company)
nie-|czyn|-ny 0 closed, out of order <czynny ~ADJ:neg
Mediolan 4 Milan
ekstremista 42 extremist
nie-|aktu|-alny 0 out of date, no longer valid <aktualny ~ADJ:neg
ro|-ić 400 (się) to swarm, teem <rój #|(verb)
ser|-nik 16 cheesecake <ser ~SFX:nik
wy-|gasnąć 490 to expire; to die out <gasnąć =wygasać #to the end
Słowenia 2 Slovenia
polarny 0 polar
kra 314 ice floe
do-|pływ 4 tributary; inflow, supply <dopłynąć ~NOM:zero
s-|chod|-owy 0 of stairs, stair- <schody ~ADJ:owy #down|go
zasłonić 329 to cover, to block (a view) =zasłaniać
filharmonia 2 philharmonic, concert hall
proza 247 prose
chód 69 gait; walk; working order (na chodzie) <chodzić
Kaukaz 4 the Caucasus
mniema|-nie 3 opinion, belief (bookish) <mniemać ~NOM:vn
stanowczy 21 firm, decisive
konferenc|-yjny 0 conference <konferencja ~INTL:yjny
soj|-owy 0 soya <soja ~ADJ:owy
Egipcj|-anin 151 Egyptian (a man) <Egipt ~SFX:inhab
soja 185 soya
poważa|-nie 3 respect, esteem; (Z poważaniem) Yours sincerely <poważać ~NOM:vn
szczepić 872 to vaccinate; to graft (a plant); (się) to get vaccinated =zaszczepić
podważyć 14 to call into question, undermine; to prise up =podważać
groza 247 horror, dread
s-|prost|-owa|-nie 3 correction (in print) <sprostować ~NOM:vn #done|straight
porazić 118 to paralyse, to shock (electricity) =porażać
przydomek 338 nickname, byname
od-|kup|-ienie 3 redemption <odkupić ~NOM:vn
prze-|widyw|-alny 0 predictable <przewidywać ~ADJ:alny
łopat|-ka 1 shoulder blade; small spade, spatula <łopata ~DIM:fn
jednakowy 0 identical, the same
powikłanie 3 complication
bierzmowanie 3 confirmation (in the Catholic Church)
komik 17 comedian
kluska 1 dumpling, thick noodle
za-|opiek|-ować 242 (się) to look after, to take care of <opiekować =opiekować ~ASP:pf
irac|-ki 11 Iraqi <Irak ~ADJ:ski #Iraq
wy-|ciec 252 to leak out <ciec =wyciekać #out
kucyk 174 ponytail; pony
identyfikator 51 name badge, ID badge; identifier
krab 66 crab
łabędź 318 swan
patyk 16 stick, twig
błyskaw|-ica 24 flash of lightning <błyskać #|thing
mlecz|-ko 57 cleansing milk, lotion; (ptasie mleczko) chocolate-covered marshmallow <mleko ~DIM:fn
chwast 88 weed
siwy 0 grey (of hair)
macać 25 to feel, to touch (with the hands); to grope
miesza|-nina 5 mixture <mieszać #|(noun)
refren 4 chorus, refrain
u-|zależ|-n|-iać 18 to make dependent; (się) to get addicted <uzależnić =uzależnić ~ASP:ipf #|||keep …ing
po-|śmiać 280 (się) to have a laugh <śmiać #a while
za-|pełn|-ić 39 to fill up <pełny =zapełniać ~VRB:ić #full
cement 8 cement
sekretariat 8 secretary’s office <sekretarz
po-|tocz|-ny 6 colloquial, everyday <potoczyć ~ADJ:ny #along|roll
tekst|-owy 0 text (as in text message) <tekst ~ADJ:owy
za-|szczepić 41 to vaccinate; to graft (a plant); (się) to get vaccinated <szczepić =szczepić ~ASP:pf
od-|twarz|-acz 59 player (for music or films) <odtwarzać ~SFX:tool
filtr|-ować 12 to filter <filtr =przefiltrować ~VRB:ować
żegluga 49 shipping, navigation <żeglować
sierść 9 fur, coat (of an animal)
dolegliwość 9 ailment, complaint <dolegać
do-|radz|-ać 86 to advise <doradzić =doradzić ~ASP:ipf #||keep …ing
zięć 481 son-in-law
granicz|-yć 254 to border (on: z) <granica #|(verb)
koordynować 12 to coordinate
chomik 60 hamster
mów|-ca 43 speaker (one who gives a speech) <mówić ~SFX:agent
s-|frustrować 65 to frustrate <frustrować =frustrować ~ASP:pf
dramaturg 190 playwright <dramat
po-|z-|bywać 268 (się) to get rid of <pozbyć =pozbyć ~ASP:ipf #|off|be
u-|pokorz|-enie 3 humiliation <upokorzyć ~NOM:vn
kałuża 24 puddle
za-|strasz|-yć 14 to intimidate <straszyć =zastraszać #for keeps
skorpion 66 scorpion
wz-|ruszyć 14 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <ruszyć =wzruszać #up|move
kurs|-ować 46 to run (of trains and buses) <kurs ~VRB:ować
na-|głośn|-ienie 3 sound system; publicity <nagłośnić ~NOM:vn
po-|toczyć 82 (się) to roll; to go (of events) <toczyć =toczyć ~ASP:pf
wy-|emigrować 93 to emigrate <emigrować =emigrować ~ASP:pf
u-|przed|-ni 56 previous, prior <przed #(faded)|before|(adjective)
psychiatria 2 psychiatry
puzzle 154 jigsaw puzzle
czek 13 cheque
wrog|-ość 9 hostility <wrogi ~SFX:osc
cyniczny 0 cynical
u-|fundować 10 to fund; to treat (someone to) <fundować =fundować ~ASP:pf
sporządzać 7 to draw up, to prepare, to make <sporządzić =sporządzić
wy-|czerpa|-nie 3 exhaustion <wyczerpać ~NOM:vn
bąk 60 bumblebee (informal); horsefly; spinning top
przerastać 104 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerosnąć
spójn|-ość 9 coherence, cohesion <spójny ~SFX:osc
rodzynka 1 raisin
rekolekcje 154 retreat (days of prayer and sermons, mostly before Easter)
nie-|po-|praw|-ny 0 incorrect; incorrigible <poprawny ~ADJ:neg
toga 49 gown, toga
z-|relaks|-ować 10 to relax somebody; (się) to relax <relaksować =relaksować #done
aprobata 20 approval
pandemia 2 pandemic
zrzec 1014 (się) to renounce, give up =zrzekać
o-|gol|-ić 726 to shave <golić =golić ~ASP:pf
wice-|przewodniczący 459 vice-chairman <przewodniczący #vice|chairman
poet|-ka 1 poet (a woman) <poeta ~SFX:fem
integralny 0 integral
eksplodować 153 to explode
szal|-ik 16 scarf <szal ~DIM:m
uniwersum 52 universe (of a film, of a series of books)
Meksyk|-anin 209 Mexican (a man) <Meksyk ~SFX:inhab
strych 73 attic, loft
wyluzować 10 to chill out (informal)
klamka 1 door handle
za-|budować 10 to build on, to develop; to build in <budować =zabudowywać #over
kasować 87 to validate (a ticket); to delete =skasować
podleg|-ły 48 subordinate <podlegać #|…-ed
trawić 159 to digest =strawić
bank|-o-|mat 8 cash machine, ATM <bank ~CMP:compound #||machine
wy-|łącz|-n|-ość 9 exclusive rights, exclusivity <wyłączny ~SFX:osc
konklawe 36 conclave (to elect a pope)
eksperyment|-ować 129 to experiment <eksperyment ~VRB:ować
bełkot 8 gibberish
klif 4 cliff
pchnąć 90 to push, to shove <pchać =pchać
ryż|-owy 0 rice <ryż ~ADJ:owy
żarc|-ik 13 little joke <żart ~DIM:m
nie-|pełny 0 incomplete <pełny ~ADJ:neg
za-|nie-|dbać 33 to neglect <dbać =zaniedbywać #(faded)|not
domino 15 dominoes
od-|izolować 10 to isolate <izolować =izolować #away
nieprzewidywalny 0 unpredictable <przewidywać
umknąć 89 to escape, slip away =umykać
wrzeszczeć 135 to yell, scream =wrzasnąć
jednoczyć 121 to unite, to unify; (się) to unite, to join forces =zjednoczyć
od-|dział|-ywać 269 to affect, to have an effect (on: na) <oddziałać =oddziałać ~ASP:ipf
do-|rwać 301 to get hold of, get one’s hands on (informal) <rwać #as far as
s-|kusić 438 to tempt <kusić =kusić ~ASP:pf
astma 5 asthma
wrzeć 947 to boil; to seethe
od-|żyw|-iać 7 to nourish; (się) to eat (well, badly) <odżywić =odżywić ~ASP:ipf #||keep …ing
nie-|moralny 0 immoral <moralny ~ADJ:neg
wesz 923 louse
za-|ładować 10 to load <ładować =ładować #full
od-|puszczać 25 to let go, to give up; to forgive (sins) <odpuścić =odpuścić ~ASP:ipf
wilgoć 333 damp, moisture
dręczyć 71 to torment, haunt
nasiono 15 seed
Lizbona 5 Lisbon
za-|licz|-enie 3 pass, credit (at university) <zaliczyć ~NOM:vn
kontr-|wywiad 30 counter-intelligence <wywiad ~NPFX:degree #against|intelligence service
po-|słusz|-ny 6 obedient <słuchać ~ADJ:ny #after|listen
meteoryt 8 meteorite
radi|-o-|wóz 201 police car <radio ~CMP:compound #radio||vehicle
majonez 4 mayonnaise
u-|dogodn|-ienie 3 amenity, convenience <dogodny #make||(noun)
do-|gad|-ywać 219 (się) to get on (with: z) <dogadać =dogadać ~ASP:ipf
pryszcz 59 spot, pimple
roz-|mieścić 79 to place, distribute <mieścić =rozmieszczać #around|place
wodór 74 hydrogen <woda
w-|dech 73 breath in <wdychać ~NOM:zero
cylinder 189 cylinder; top hat
namiętn|-ość 9 passion <namiętny ~SFX:osc
od-|lot 8 departure (of a plane), take-off <odlecieć #away|flight
zwyciężać 18 to win, to triumph, to defeat <zwyciężyć =zwyciężyć
po-|rozumieć 777 (się) to reach an agreement, to communicate <rozumieć =porozumiewać #done
mus 4 mousse; (informal) a must, something you have to do
ws-|trząsać 7 to shake, to shock <wstrząsnąć =wstrząsnąć ~ASP:ipf
eksponat 8 exhibit
kurtyna 5 curtain (in a theatre)
anatomia 2 anatomy
roz-|biór|-ka 1 demolition <rozebrać ~NOM:ek
wy-|gnać 33 to banish, drive out <gnać =wyganiać #|drive, chase
zrzeszenie 3 association
skreślić 47 to cross out =skreślać
u-|stanawiać 7 to establish; to set (a record) <ustanowić =ustanowić ~ASP:ipf #settled|lay down
urojenie 3 delusion
dat|-ować 103 to date (a letter, a find); (się) to date (from a time) <data ~VRB:ować
wachlarz 59 fan (held in the hand); range
namiar 26 (mostly plural, namiary) contact details, where to find somebody (informal)
obojętn|-ość 9 indifference <obojętny ~SFX:osc
Słowak 17 a Slovak
na-|tknąć 326 (się) to come across, to run into (na) <tknąć =natykać #onto
na-|dążać 25 to keep up (with: za) <nadążyć =nadążyć ~ASP:ipf
barbarzyńca 43 barbarian
rekreacja 2 recreation
korepetycje 154 private lessons, tutoring
pod-|opiecz|-ny 168 person in one’s care <opieka ~ADJ:ny
latarka 1 torch, flashlight
najeźdźca 43 invader
z-|równ|-ać 33 to level, to equate; (się) to draw level (with: z) <równać =zrównywać
tost 898 toast, toasted sandwich
niewyobrażalny 0 unimaginable <wyobrażać
fałszować 12 to forge, falsify; to sing out of tune =sfałszować
sześć|-dziesiąt|-y 63 sixtieth <sześćdziesiąt
sejf 4 safe
idiot|-yzm 4 idiocy <idiota ~INTL:ista
kondolencje 154 condolences
kleszcz 172 tick (the insect)
na-|rad|-a 34 meeting, conference (to decide something) <naradzić ~NOM:zero #(faded)|advice
wy-|promować 10 to promote <promować =promować ~ASP:pf
nowela 80 short story
nie-|daleki 11 near, not far off <daleki ~ADJ:neg
nieudacznik 17 loser, failure (a person) <udać
wesel|-ny 0 wedding <wesele ~ADJ:ny
roz-|baw|-ić 41 to amuse, make laugh <bawić =rozbawiać #starting
wiedźma 5 witch
adoracja 2 adoration
na-|bór 74 recruitment, intake <nabrać ~NOM:zero
pszenica 24 wheat
gałka 1 knob; scoop (of ice cream)
w-|leźć 488 to climb in, get in (informal) <leźć =włazić #in
pod-|po-|wiedzieć 762 to prompt, to suggest <powiedzieć =podpowiadać #secretly
koniunktura 28 economic situation, boom
zadowalać 18 to satisfy, to please; (się) to make do, to content oneself (with: INS) <zadowolić =zadowolić
wy-|mar|-ły 48 extinct; deserted <wymrzeć ~PART:ly #to the end|die|that has …
łagodz|-ić 136 to soothe, ease <łagodny =złagodzić ~VRB:ić
Malbork 16 Malbork (the town with the great castle)
magnes 4 magnet
równ|-o-|znacz|-ny 0 equivalent, tantamount <znaczyć ~CMP:compound #equal||mean
za-|fascynować 10 to fascinate; (się) to be fascinated <fascynować =fascynować ~ASP:pf
s-|paraliżować 10 to paralyse <paraliżować =paraliżować #done
za-|hamować 10 to brake; to hold back, to inhibit <hamować =hamować ~ASP:pf
nud|-y 75 boredom, a bore <nuda
modyfikować 12 to modify =zmodyfikować
Chorwat 44 Croat <Chorwacja
antyczny 0 ancient; antique
u-|form|-ować 10 to form, to shape <formować =formować ~ASP:pf
rosół 255 clear chicken soup
skorupa 5 shell, crust
sen|-ny 6 sleepy <sen ~ADJ:ny
za-|tonąć 146 to sink, to go down <tonąć =tonąć #(faded)|sink
baseball 358 baseball
wyzysk 13 exploitation <wyzyskać
trzysta 382 three hundred
kinematografia 2 cinema, film-making
zakaźny 0 infectious
dyskretny 6 discreet
wybacz|-enie 3 forgiveness <wybaczyć ~NOM:vn
aneks 4 annex (to a contract); (aneks kuchenny) kitchenette
obuwie 67 footwear
s-|pód|-nicz|-ka 1 (short) skirt <spódnica ~DIM:fn
po-|ćwiczyć 82 to practise, to exercise, to train <ćwiczyć =ćwiczyć ~ASP:pf #a while|practise
tłumacz|-ka 1 translator, interpreter (woman) <tłumacz ~SFX:fem
zwinąć 139 to roll up; to pinch, steal (informal); (się) to curl up; to pack up and go (informal) =zwijać
perfekcja 2 perfection
ob-|służ|-yć 14 to serve (customers); (się) to serve oneself, to help oneself <służyć =obsługiwać #all around
prze-|tworzyć 206 to process, to convert <tworzyć =przetwarzać #over again
teść 481 father-in-law
molo 383 pier
parapet 8 windowsill
grunt|-owny 6 thorough <grunt ~ADJ:ny
jen 66 yen
plansza 24 board (for a game); chart
barier|-ka 1 railing, barrier <bariera ~DIM:fn
prze-|dyskutować 10 to discuss, to debate <dyskutować =dyskutować ~ASP:pf
wibracja 2 vibration
zwierz|-yna 5 game (wild animals) <zwierzę #|(noun)
dziw 4 wonder, marvel (nie dziw, że: no wonder that)
czel|-n|-ość 9 nerve, cheek (impudence) <czoło ~SFX:osc #forehead
karaoke 36 karaoke
reggae 36 reggae
zdezorientowany 0 confused, disoriented
pal|-acz 35 smoker <palić ~SFX:agent
testosteron 4 testosterone
wyłaniać 7 to select; (się) to emerge =wyłonić
s-|późn|-iać 18 (się) to be late (for: na) <spóźnić =spóźnić ~ASP:ipf #||keep …ing
zł|-oś|-liw|-ość 9 malice, spite; spiteful remark <złośliwy ~SFX:osc
nie-|zręczny 0 awkward, clumsy <zręczny ~ADJ:neg
roz-|różn|-ienie 3 distinction <rozróżnić ~NOM:vn
wy-|czerp|-any 0 exhausted; used up <wyczerpać ~PART:ny
edukować 12 to educate
waza 5 soup tureen; large ornamental vase, urn (for flowers: wazon)
pędzel 177 paintbrush
po-|most 88 jetty, landing stage <most #over|bridge
zadość|uczyn|-ienie 3 compensation, redress <zadośćuczynić ~NOM:vn
śpiączka 1 coma <spać
rozbieżn|-ość 9 discrepancy <rozbieżny ~SFX:osc
profesja 2 profession
dogodny 6 convenient, suitable
krzyż|-ówka 1 crossword; crossroads; cross (between breeds) <krzyż #cross
pochylić 47 to bend, tilt; (się) to bend down, lean =pochylać
kłoda 105 log
wod|-o-|ciąg|-owy 0 water supply, water (pipe) <wodociąg ~ADJ:owy
u-|mówi|-ony 45 having an appointment; arranged, agreed <umówić ~PART:ny
król|-icz|-ek 110 bunny, little rabbit <królik ~DIM:m
obfity 117 abundant, plentiful
archeolog 356 archaeologist
dmuchać 7 to blow =dmuchnąć
życz|-liwy 40 kind, well-meaning <życzyć ~ADJ:liwy
krocz|-yć 121 to stride <krok #|(verb)
premedytacja 2 premeditation
mę|-sk|-ość 9 manliness, manhood <męski ~SFX:osc
Wieliczka 1 Wieliczka (the town with the salt mine)
golf|-owy 0 golf <golf ~ADJ:owy
za-|urocz|-yć 14 to enchant, charm <urok #done|charm|(verb)
skromn|-ość 9 modesty <skromny ~SFX:osc
pomp|-ka 1 (bicycle) pump; press-up <pompa ~DIM:fn
z-|nie-|chęc|-ać 18 to discourage; (się) to lose heart <zniechęcić =zniechęcić ~ASP:ipf #make|not|willingness|keep …ing
wdzięk 13 charm, grace
wy-|odrębn|-ić 39 to separate out, distinguish <odrębny ~VRB:ić #out
tarcz|-yca 24 thyroid <tarcza #shield|thing
komplikować 106 to complicate; (się) to get complicated =skomplikować
głaz 4 boulder
śmietan|-ka 1 single cream <śmietana ~DIM:fn
po-|południ|-owy 0 afternoon <popołudnie ~ADJ:owy
curry 36 curry
gestapo 36 Gestapo
o-|płac|-alny 0 profitable, worthwhile <opłacać ~ADJ:alny
trzon 4 shaft; core
wielbłąd 310 camel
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
typ|-ek 223 shady character (informal) <typ #|one who
księżyc|-owy 0 lunar, moon <księżyc ~ADJ:owy
ofiar|-ny 6 self-sacrificing; sacrificial <ofiara ~ADJ:ny #sacrifice
rozkosz 72 delight, bliss
peruka 22 wig
obe-|rwać 301 to tear off; to get hit (informal) <rwać =obrywać #off
politolog 190 political scientist
anonim|-ow|-ość 9 anonymity <anonimowy ~SFX:osc
swędzieć 869 to itch
hacz|-yk 16 (small) hook; catch, snag <hak ~DIM:m
funkcjon|-aln|-ość 9 functionality <funkcjonalny ~SFX:osc
transmitować 12 to broadcast, to transmit
łaźnia 31 public baths
kajdanki 125 handcuffs
filiżanka 1 cup (for tea, coffee)
wypierać 7 to oust; (się) to deny, disown =wyprzeć
bez-|praw|-ny 0 unlawful <prawo ~ADJ:ny #without|law
inicjał 37 initial (letter)
widły 930 pitchfork
leń 667 lazy person
mobiln|-ość 9 mobility <mobilny ~SFX:osc
graffiti 36 graffiti
kombi 36 estate car
stówa 5 a hundred (informal), a hundred-zloty note <sto
farmaceuta 100 pharmacist
żył|-ka 1 fishing line; small vein <żyła ~DIM:fn
jedn|-o-|osob|-owy 0 for one, single (of a room) <osoba ~CMP:number #one||person
orędzie 67 address (to the nation), message
nie-|od-|po-|wiedz|-ialny 0 irresponsible <odpowiedzialny ~ADJ:neg
stromy 0 steep
kaszub|-ski 11 Kashubian <Kaszuby ~ADJ:ski
konkurenc|-yjn|-ość 9 competitiveness <konkurencyjny ~SFX:osc
szczotka 1 brush
bez-|sil|-ny 6 powerless, helpless <siła ~ADJ:ny
kwadrans 662 quarter of an hour
drzem|-ka 1 nap <drzemać ~NOM:ek
wiśnia 31 (sour) cherry, cherry tree
ciężar|-owy 0 for freight <ciężar ~ADJ:owy
broszura 28 brochure
z-|wariow|-any 0 crazy, wild <zwariować ~PART:ny
pozbawiać 7 to deprive (of something) <pozbawić =pozbawić
kreda 34 chalk
klasyfikować 12 to classify =sklasyfikować
zaległy 48 overdue
konstruować 87 to construct =skonstruować
ze-|mścić 998 (się) to take revenge <mścić =mścić ~ASP:pf
zdumiewać 104 to astonish =zdumieć
wy-|ginię|-cie 32 extinction <wyginąć ~NOM:vn
sęk 16 knot (in wood); snag
aromat 8 aroma
gromada 34 group, bunch
stykać 18 (się) to touch, be in contact =zetknąć
łosoś 421 salmon
krzyw|-a 144 curve <krzywy
przed-|ostatni 56 last but one <ostatni #before|last
papuga 49 parrot
u-|doskonal|-ić 47 to perfect, to improve <doskonalić =doskonalić ~VRB:ić #done|perfect|make
za-|o-|patr|-ywać 68 to supply, to provide, to equip (with: w) <zaopatrzyć =zaopatrzyć ~ASP:ipf
za-|chcieć 494 (się) to begin to feel like it (zachciało mi się: I felt like) <chcieć #starting
zoologiczny 0 zoological
dobr|-o-|czyn|-ny 0 charitable; beneficial <czynić ~CMP:compound #good||do
s-|komponować 10 to compose <komponować =komponować ~ASP:pf
nie-|regul|-arny 0 irregular <regularny ~ADJ:neg
opatrzność 9 providence
rzeź|-b|-iarz 35 sculptor <rzeźba ~SFX:arz
pojmać 33 to capture, to seize (bookish)
wyjawić 41 to reveal, disclose =wyjawiać
u-|bez-|piecz|-yć 14 to insure; (się) to take out insurance, to insure oneself <bezpieczny =ubezpieczać ~VRB:ić #make|without|care
lilia 2 lily
za-|park|-ować 10 to park <parkować =parkować ~ASP:pf
przeciw-|stawiać 7 to set against, to contrast; (się) to oppose, to stand up to <przeciwstawić =przeciwstawić ~ASP:ipf
gnić 596 to rot =zgnić
thriller 51 thriller
astronom 58 astronomer
włócznia 31 spear
przyrodni 56 half-, step- (of a brother or sister)
błyskawicz|-ny 0 lightning-fast, instant <błyskawica ~ADJ:ny
strasz|-liwy 40 terrible, dreadful <straszyć ~ADJ:liwy
roz-|pal|-ić 47 to light (a fire) <palić =rozpalać #starting
wy-|równ|-ywać 68 to level, to even out; to equalise <wyrównać =wyrównać ~ASP:ipf
ryb|-o-|łów|-stwo 15 fishing, fishery <ryba ~CMP:compound #fish||catch
kurort 8 holiday resort, spa
wyzwalać 7 to liberate, to free, to release <wyzwolić =wyzwolić
kołek 19 peg, stake
po-|lep|-sz|-enie 3 improvement <polepszyć ~NOM:vn
najem 432 renting, tenancy
pożyczać 7 to lend; to borrow (from: od) <pożyczyć =pożyczyć
archidiecezja 2 archdiocese <diecezja
za-|wstydz|-ić 50 to put to shame; (się) to feel ashamed <wstydzić =zawstydzać #make
konsorcjum 52 consortium
zbroj|-enie 3 arming; (plural) armaments <zbroić ~NOM:vn #arms, gear
Niem|-ka 1 German (woman) <Niemiec ~SFX:fem
na-|wróc|-enie 3 conversion (religious) <nawrócić ~NOM:vn
za-|baw|-ić 183 to entertain; to stay (for a time); (się) to have fun, to have a good time <bawić =zabawiać #(faded)
u-|warunk|-owa|-nie 3 condition, conditioning <uwarunkować ~NOM:vn
brzydzić 294 to disgust (brzydzi mnie to: it disgusts me); (się) to be disgusted by, to loathe
u-|lokować 10 to place, to invest <lokować =lokować ~ASP:pf
w-|ciel|-ać 7 to incorporate; (się) to play (a role) <wcielić =wcielić ~ASP:ipf #||keep …ing
roz-|luź|-n|-ić 39 to loosen; (się) to relax <luźny =rozluźniać ~VRB:ić #apart
rysa 5 scratch, crack
ekspedycja 2 expedition
gąbka 1 sponge
judo 36 judo
kilkoro 250 a few (children, or a mixed group) <kilka
lotto 36 the lottery
mate 36 mate (South American tea)
tsunami 36 tsunami
kołdra 353 duvet, quilt
prze-|mieśc|-ić 79 to move, to shift <miejsce =przemieszczać #across||(verb)
kąpać 217 to bath, to bathe; (się) to have a bath =wykąpać
odchyl|-enie 3 deviation <odchylić ~NOM:vn
kłódka 1 padlock
obfitować 157 to abound (in: w) <obfity
u-|nie-|waż|-n|-ić 39 to annul, cancel <nieważny =unieważniać ~VRB:ić #make|not
s-|krac|-ać 7 to shorten, to cut short <skrócić =skrócić ~ASP:ipf #||keep …ing
nawiedzony 45 haunted; nuts (informal)
w-|ręcz|-ać 7 to hand over, to present <wręczyć =wręczyć ~ASP:ipf #||keep …ing
puder 410 powder (for the face, the skin)
starczać 27 to be enough, to last <starczyć =starczyć
topór 482 axe
trampek 110 canvas shoe, trainer
przy-|pis 4 footnote, note <przypisać ~NOM:zero #to|write
na-|bywać 7 to acquire, purchase (formal) <nabyć =nabyć ~ASP:ipf
termin|-arz 59 schedule, diary <termin #date|thing for
zaludnić 39 to populate =zaludniać
jaj|-ecz|-nica 24 scrambled eggs <jajko #||thing
u-|tonąć 146 to drown <tonąć =tonąć #(faded)
o-|grzać 207 to warm, to heat; (się) to warm up, to get warm <grzać =ogrzewać
piętno 15 stigma, brand
wy-|twór 74 product, creation <wytworzyć ~NOM:zero
nonsens 4 nonsense <sens
plener 26 open air, outdoor location
dżentelmen 53 gentleman
dwukrotny 0 double, twofold
forsa 5 cash, dough (informal)
chłód 69 chill, coolness
specjal|-ist|-ka 1 specialist (a woman) <specjalista ~SFX:fem
furia 2 fury, rage
za-|ręcz|-yny 84 engagement (to be married) <zaręczyć #||(noun)
gniazd|-ko 57 socket (for a plug); little nest <gniazdo ~DIM:fn
synagoga 49 synagogue
o-|kłam|-ywać 140 to lie to somebody <okłamać =okłamać ~ASP:ipf
opresja 2 a tight spot; oppression
o-|świetl|-ić 442 to light, to light up, to illuminate <światło =oświetlać #all around||(verb)
zakazić 118 to infect, to contaminate =zakażać
astronomia 2 astronomy
tar|-cie 32 friction <trzeć ~NOM:vn
po-|żał|-ować 81 to regret, to be sorry (for) <żałować =żałować ~ASP:pf
sałata 20 lettuce
zdeterminowany 0 determined
godzin|-ka 1 an hour (said lightly) <godzina ~DIM:fn
solidarny 6 loyal to each other, showing solidarity
nie-|mały 48 considerable, no small <mały ~ADJ:neg
hart 8 (hart ducha) fortitude, strength of mind
pod-|grzewać 7 to heat up <podgrzać =podgrzać ~ASP:ipf
przy-|śpieszyć 14 to speed up (also przyspieszyć) <śpieszyć =przyśpieszać #extra
świetn|-ość 9 splendour <świetny ~SFX:osc
wy-|miot|-ować 106 to vomit <wymioty =zwymiotować ~VRB:ować
wod|-o-|ciąg 13 water pipes, waterworks <woda ~CMP:compound #water||pull
licencjat 8 bachelor’s degree
wy-|ładować 10 to unload <ładować =wyładowywać #out
now|-o-|rocz|-ny 0 New Year’s <rok ~CMP:compound #new||year
nakłonić 96 to persuade, induce =nakłaniać
zwierz 249 beast, wild animal; game
wchłonąć 139 to absorb, soak up =wchłaniać
sweter|-ek 19 (little) jumper, sweater <sweter ~DIM:m
zetknąć 83 to bring together; (się) to come into contact =stykać
wy-|schnąć 962 to dry up, to get dry <schnąć =schnąć #out
kłaniać 25 (się) to bow; to greet =ukłonić
koszmar|-ny 6 nightmarish, ghastly <koszmar ~ADJ:ny
zważać 25 to pay heed (to: na)
spierać 268 (się) to argue
żądz|-a 24 lust, craving <żądać
banan|-owy 0 banana <banan ~ADJ:owy
Hindus 53 Indian (a man from India)
hindus 53 Hindu
piżama 5 pyjamas
nieszczęsny 152 wretched, unfortunate
otucha 134 comfort, encouragement
o-|pal|-ić 47 (się) to get a tan <palić =opalać #all over
mnogi 221 multiple; plural (liczba mnoga)
za-|spokaj|-ać 7 to satisfy, to meet (a need) <zaspokoić =zaspokoić ~ASP:ipf #||keep …ing
pod-|po-|wiedź 176 hint, prompt <podpowiedzieć ~NOM:zero
za-|wiad|-om|-ić 41 to inform, to notify <wiadomy =zawiadamiać ~VRB:ić #make
prze-|ścier|-adło 113 sheet (on a bed) ~SFX:tool #over|spread
za-|nie-|czyśc|-ić 79 to pollute, to contaminate <nieczysty =zanieczyszczać ~VRB:ić #all over|not
sprząt|-aczka 1 cleaner (woman) <sprzątać #|woman
symfonia 2 symphony
s-|pustosz|-yć 14 to lay waste, devastate <pustoszyć =pustoszyć #done
prze-|szuka|-nie 3 search <przeszukać ~NOM:vn
piszczeć 135 to squeak, to squeal =pisnąć
po-|bocz|-e 92 roadside, hard shoulder <bok #along
sandał 827 sandal
mędrz|-ec 686 wise man, sage <mądry #wise|one who
redukować 12 to reduce =zredukować
u-|nie-|waż|-n|-ienie 3 annulment <unieważnić ~NOM:vn
zawinąć 139 to wrap up; to roll up (one’s sleeves) =zawijać
pielęgnować 12 to nurse, to tend
sauna 5 sauna
jojo 36 yo-yo
przeciw-|ciało 371 antibody <ciało
kpić 650 to mock =zakpić
wydłużać 7 to lengthen, extend; (się) to get longer =wydłużyć
wy-|śmiać 207 to make fun of, to ridicule <śmiać =wyśmiewać #out
gorycz 72 bitterness <gorzki
owinąć 139 to wrap =owijać
router 51 router
przezroczysty 107 transparent, see-through
prze-|puścić 79 to let through; to miss (a chance) <puścić =przepuszczać #through
misa 5 large bowl, basin
nafta 20 paraffin, kerosene
wy-|łącz|-ny 0 exclusive <wyłączyć ~ADJ:ny
ob-|jawić 41 to reveal; (się) to appear, show itself <jawić =objawiać #(faded)
noż|-yczk|-i 125 scissors <nożyce #knife|little
przy-|chyl|-ny 6 favourable, well-disposed <przychylić ~ADJ:alny
przekon|-ujący 21 convincing <przekonywać ~PART:acy
ranczo 260 ranch
wy-|mieszać 33 to mix, to stir <mieszać =mieszać ~ASP:pf
z-|mal|-eć 141 to grow smaller, to dwindle <maleć =maleć ~ASP:pf
brnąć 519 to wade, to trudge; to get in deeper (into: w)
musztarda 34 mustard
balans 186 balance
drwa 569 firewood
reprodukcja 2 reproduction, print
weterynar|-ia 2 veterinary medicine <weterynarz #|(noun)
odroczyć 14 to postpone, adjourn (formal) =odraczać
pełn|-o-|let|-ni 56 of age <lato ~CMP:compound #full||year
prze-|zwyciężyć 14 to overcome <zwyciężyć =przezwyciężać #through
sanatorium 52 sanatorium
budyń 523 blancmange, custard-like pudding
przy-|kuć 102 to rivet, catch (attention); to chain (to: do) <kuć =przykuwać #to
skrupuł 37 scruple
wy-|kształc|-ić 70 to educate, to train; to develop <kształcić =kształcić ~ASP:pf
o-|klask|-i 330 applause <klaskać ~NOM:zero
lin|-ka 1 thin rope, cable <lina ~DIM:fn
wilkołak 60 werewolf <wilk
po-|czyn|-ić 96 to make (progress, arrangements; formal) <czynić #done
tłuc 895 to break, to smash (glass); to pound =stłuc
zastraszać 7 to intimidate =zastraszyć
buł|-eczka 1 small roll <bułka ~DIM:fn
star|-o-|żyt|-n|-ość 9 antiquity <starożytny ~SFX:osc
notat|-nik 16 notebook <notatka ~SFX:nik #note
ton|-acja 2 key (in music); shade, tone (of colours) <ton ~INTL:cja
kelner|-ka 1 waitress <kelner ~SFX:fem
obserwatorium 52 observatory
po-|marzyć 82 to dream for a while <marzyć #a while
pogod|-ny 6 fine, sunny; cheerful <pogoda ~ADJ:ny
wić 199 (się) to wind, writhe
komponować 12 to compose =skomponować
cyfryzacja 2 digitisation <cyfra
ateizm 4 atheism
de-|nerw|-ujący 21 annoying <denerwować ~PART:acy
szeptać 877 to whisper =szepnąć
za-|żal|-enie 3 complaint <żalić #(faded)|complain|…-ing
Neapol 55 Naples
mania 2 mania
baran|-ek 110 lamb <baran ~DIM:m
alert 8 alert, warning
mikroskop 4 microscope
wzbogacać 7 to enrich; (się) to get rich =wzbogacić
Brazyl|-ijczyk 17 Brazilian (a man) <Brazylia ~SFX:inhab
przygnębi|-ający 21 depressing <przygnębiać ~PART:acy
eksponować 12 to display, to emphasise =wyeksponować
pestka 1 pip, stone (of a fruit)
szorstki 11 rough, coarse
bandaż 501 bandage
fach|-owy 0 professional, expert <fach ~ADJ:owy
atrament 8 ink
Kanad|-yjczyk 17 Canadian (a man) <Kanada ~SFX:inhab #Canada|one from
retoryczny 0 rhetorical
bujać 7 to rock, to swing; to tell stories, to fib =pobujać
nie-|by|-wa|-ły 48 unheard-of, remarkable <bywać ~ADJ:neg #not|be|now and then|that has …
rozpuszczać 7 to dissolve, melt (something); to let down (one’s hair); (się) to dissolve, melt =rozpuścić
prze-|szukać 33 to search (a place) <szukać =przeszukiwać #through
szept 8 whisper
od-|wiecz|-ny 6 age-old, eternal <wiek ~ADJ:ny #since|age
potwor|-ny 6 monstrous, horrible <potwór ~ADJ:ny
spuszczać 38 to lower; to let out; to flush =spuścić
na-|chyl|-ić 47 to bend, to tilt (something); (się) to bend over, to lean over =nachylać #over|bend|(verb)
murawa 5 lawn, turf, pitch
burz|-yć 71 to demolish; to stir up <burza =zburzyć #|(verb)
kar|-alny 0 punishable <karać ~ADJ:alny
bezczeln|-ość 9 cheek, impudence <bezczelny ~SFX:osc
krwi|-o-|noś|-ny 0 blood (as in blood vessel) <krew ~CMP:compound #blood||carry
fasol|-ka 1 beans (small), green beans <fasola ~DIM:fn
z-|aktual|-izować 10 to update <aktualizować =aktualizować ~ASP:pf
do-|sięgnąć 566 to reach <sięgnąć =dosięgać #as far as
sierp 64 sickle
wy-|dech 73 breath out; exhaust <wydychać ~NOM:zero
wy-|nalaz|-ca 43 inventor <wynaleźć ~SFX:agent
Austr|-iak 17 Austrian (a man) <Austria ~SFX:inhab
ze-|pchnąć 90 to push off, push down <pchnąć =spychać #off
szpinak 13 spinach
chat|-ka 1 little hut <chata ~DIM:fn
prze-|budować 10 to rebuild, to convert <budować =przebudowywać #over again
nie-|do-|jrza|-ły 48 immature, unripe <dojrzały ~ADJ:neg
w-|patr|-ywać 269 (się) to stare, to gaze (at: w) <patrzeć ~ASP:ipf #into
za-|pożyczyć 14 to borrow (a word, an idea); (się) to run into debt <pożyczyć =zapożyczać #(faded)|borrow
za-|staw|-a 5 tableware, dinner service <zastawić ~NOM:zero #full|make stand|(noun)
od-|czuć 102 to feel, to sense <czuć =odczuwać #back
dojrzewać 18 to ripen, to mature <dojrzeć =dojrzeć
prze-|dawk|-ować 81 to overdose <dawkować #too much|dose
zwijać 7 to roll up; (się) to curl up; to pack up and go (informal) =zwinąć
bliźniacz|-ka 1 twin (sister) <bliźniak ~SFX:fem #twin
upośledzenie 3 disability, impairment
furtka 1 gate, garden gate
Norweg 437 Norwegian (a man) <Norwegia
kujawski 11 of Kujawy (a region north-west of Warsaw)
nie-|spokoj|-ny 0 restless, uneasy <spokojny ~ADJ:neg
u-|pór 74 stubbornness, obstinacy <uprzeć ~NOM:zero #(faded)|push
nie-|stos|-owny 0 improper, out of place <stosowny ~ADJ:neg
u-|pokarz|-ać 7 to humiliate <upokorzyć =upokorzyć ~ASP:ipf #||keep …ing
kapeć 626 slipper
gwint 8 thread (of a screw)
wy-|remont|-ować 10 to renovate, redecorate <remontować =remontować #done
karnet 8 pass, season ticket
po-|rozumiewać 25 (się) to communicate (with: z) <porozumieć =porozumieć ~ASP:ipf
wegański 11 vegan
przełącz|-nik 16 switch <przełączać ~SFX:nik
mech 685 moss
sympozjum 52 symposium
prost|-o-|kąt 149 rectangle <kąt ~CMP:compound #straight||angle
para|sol|-ka 1 umbrella <parasol ~DIM:fn
jabłoń 120 apple tree
po-|pchnąć 90 to push, give a push <pchnąć =popychać #a little
śpieszyć 254 (się) to be in a hurry (another spelling of spieszyć) =pośpieszyć
jedwab 621 silk
pogrążać 25 to plunge somebody (into: w); (się) to sink, be plunged (into: w) =pogrążyć
za-|pragnąć 89 to feel a longing for, to start wanting <pragnąć #start
wy-|specjal|-izować 10 (się) to specialise (in: w) <specjalizować =specjalizować ~ASP:pf
anegdota 20 anecdote
huk 13 bang, boom, roar
siny 0 blue, livid (from cold or a bruise)
ob-|jaśn|-ienie 3 explanation <objaśnić ~NOM:vn #make|clear
zwisać 18 to hang down, dangle
upierać 25 (się) to insist (on: przy) =uprzeć
manuskrypt 8 manuscript
opalać 7 (się) to sunbathe =opalić
wieśn|-iak 17 yokel, boor (contemptuous); peasant, villager (old-fashioned) <wieś ~SFX:inhab #village
zbyt|-ni 56 excessive <zbyt #|(adjective)
jaszczurka 1 lizard
zadziwiać 131 to astonish, amaze =zadziwić
mał|-o-|let|-ni 56 underage <lato ~CMP:compound #few||year|(adjective)
u-|ży|-tk|-ować 12 to use, to make use of <użytek ~VRB:ować #(faded)|use
wy-|rost|-ek 19 appendix; teenage boy <wyrosnąć ~NOM:ek #out|grow|thing
o-|truć 102 to poison <truć =truć ~ASP:pf
przekora 200 contrariness, defiance
miliard|-er 29 billionaire <miliard #|one who
gips 4 plaster (cast)
z-|wlekać 268 to put off, to delay (with: z) <wlec #(faded)
podeszły 48 advanced (podeszły wiek: old age)
po-|chwal|-ać 123 to approve of <chwalić #(faded)|praise|(verb)
wieczor|-owy 0 evening (as in evening dress) <wieczór ~ADJ:owy
szopa 5 shed
zaprzeć 156 to brace; (się) to deny; to dig one’s heels in =zapierać
wy-|równa|-nie 3 levelling; equaliser <wyrównać ~NOM:vn
do-|sta|-tek 23 abundance, comfort <dostać ~NOM:ek #enough|stand
wy-|czerp|-ujący 21 exhausting; exhaustive <wyczerpywać ~PART:acy
szpieg|-ostwo 15 espionage <szpieg ~SFX:stwo
ziem|-niacz|-any 0 potato (as in potato soup) <ziemniak #||(adjective)
trąba 5 trumpet; trunk (of an elephant)
panik|-ować 111 to panic <panika =spanikować ~VRB:ować
za-|pał|-ka 1 match (to light a fire) <zapalić ~NOM:ek #starting|burn
zauważ|-alny 0 noticeable <zauważać ~ADJ:alny
pizz|-eria 2 pizzeria <pizza ~SFX:place #pizza|place for
ojczym 53 stepfather <ojciec
za-|tłocz|-ony 45 crowded <zatłoczyć ~PART:ny #full|crowd
nawiedzić 50 to strike (of a disaster); to haunt =nawiedzać
galaret|-ka 1 jelly <galareta ~DIM:fn
barszcz 85 beetroot soup, borscht
doić 560 to milk =wydoić
hurt 8 wholesale (trade in large amounts)
pływ|-ak 17 swimmer <pływać ~SFX:agent
jard 360 yard (91 cm)
safari 36 safari
kołnierz 59 collar
po-|grom|-ca 43 conqueror; tamer (of lions); (Pogromcy duchów) Ghostbusters <pogromić ~SFX:agent #(faded)|thunder|one who
prze-|pysz|-ny 6 delicious <pyszny #very
brunetka 1 brunette
wieprz 172 hog
chaot|-yczny 6 chaotic <chaos ~INTL:yczny
osłaniać 7 to shield <osłonić =osłonić
roz-|różn|-ić 39 to distinguish, tell apart <różnić =rozróżniać #apart
wy-|walać 25 to chuck out; to sack; (się) to fall over <wywalić =wywalić ~ASP:ipf #|dump, topple
za-|kłócić 70 to disturb, to disrupt <kłócić =zakłócać #done
trzy|let|-ni 56 three-year-old, three-year <lato ~CMP:number #three|year
prezydium 52 presidium
sceptyczny 0 sceptical
roze-|rwać 130 to tear apart; (się) to have some fun <rwać =rozrywać #apart
przynęta 20 bait
sarna 829 roe deer
u-|stabil|-izować 10 to stabilise; (się) to settle, to become stable <stabilizować =stabilizować ~ASP:pf
s-|pust 88 trigger <spuścić ~NOM:zero
wchłaniać 7 to absorb, soak up =wchłonąć
czuj|-n|-ość 9 vigilance <czujny ~SFX:osc
potknąć 83 (się) to stumble, to trip (over: o) =potykać
pier|-nik 16 gingerbread <pieprz #pepper|thing
pociecha 134 comfort, joy; kid (informal)
zgrabny 6 shapely; deft
napotykać 228 to come across, encounter =napotkać
ileż 617 how much, how many (with feeling)
u-|szczęśliw|-ić 41 to make happy <szczęśliwy =uszczęśliwiać ~VRB:ić #make
od-|wieźć 270 to drive (someone) to a place, to take home or back <wieźć =odwozić #back
dżinsy 581 jeans
walc 249 waltz
roz-|bro|-ić 165 to disarm; to defuse <broń =rozbrajać #un-||(verb)
wy-|palać 38 to burn out; to smoke; to fire (a gun); (się) to burn out, to go out <wypalić =wypalić ~ASP:ipf #|burn
z-|gasnąć 490 to go out (of a light, a fire) <gasnąć =gasnąć #done
pod-|nóż|-e 92 foot (of a mountain) <noga #under|foot
wełna 5 wool
czar|-ować 46 to cast spells, to charm <czar =oczarować ~VRB:ować
roz-|ładować 10 to unload; to run down (a battery); (się) to run down, go flat <ładować =rozładowywać #un-
konsekwentny 6 consistent
Kamil|-a 625 a woman’s name <Kamil
zaczepić 41 to hook, catch (on); to accost =zaczepiać
inwalidz|-ki 11 disabled (wózek inwalidzki: wheelchair) <inwalida ~ADJ:ski
ryk 13 roar
po-|wiew 4 breath of wind <powiewać ~NOM:zero
rzecz|-nicz|-ka 1 spokeswoman <rzecznik ~SFX:fem #speech||female
wskrzesić 98 to bring back to life =wskrzeszać
na-|pełn|-ić 39 to fill <pełny =napełniać ~VRB:ić #full
milimetr 51 millimetre <metr
o-|skarż|-yciel 116 prosecutor, accuser <oskarżyć ~SFX:agent
dąć 554 to blow hard
cygaro 216 cigar
błękit 8 sky blue
narciarstwo 15 skiing
ze-|mdl|-eć 141 to faint <mdleć =mdleć ~ASP:pf #|weak|(verb)
gong 13 gong
prze-|rosnąć 458 to exceed, surpass; to be too much (for somebody); to grow taller than <rosnąć =przerastać #over
ser|-ek 19 soft cheese <ser ~DIM:m
przymierzać 38 to try on; (się) to be about to =przymierzyć
wy-|kreować 10 to create, shape <kreować =kreować ~ASP:pf
sułtan 53 sultan
wymykać 18 (się) to slip out =wymknąć
cielesny 152 bodily, physical (kara cielesna, corporal punishment) <ciało
jabłk|-owy 0 apple <jabłko ~ADJ:owy
wierzba 5 willow
taryfa 5 tariff; (informal) taxi
nie-|od-|łącz|-ny 0 inseparable, inherent ~ADJ:neg #not|away|join
rad|-ować 106 to gladden; (się) to rejoice <rad =uradować ~VRB:ić #glad|make
z-|interpretować 10 to interpret <interpretować =interpretować ~ASP:pf
marmur 26 marble
o-|grzewać 7 to heat, to warm; (się) to warm up, to get warm <ogrzać =ogrzać ~ASP:ipf
przełknąć 83 to swallow =przełykać
porcelana 5 porcelain, china
z-|jawiać 91 (się) to turn up, to appear <zjawić =zjawić ~ASP:ipf
omen 4 omen
pikantny 6 spicy, hot
brzytwa 248 (cut-throat) razor
gwizd|-ek 19 whistle <gwizdać ~NOM:ek
straż|-a|-cki 11 fire brigade, fireman’s <strażak ~ADJ:ski
rój 94 swarm
kieszonkowe 379 pocket money <kieszonka
schab|-owy 0 pork-loin (as in cutlet) <schab ~ADJ:owy
bazar 26 bazaar, market
covid 539 Covid
tofu 36 tofu
kuchen|-ka 1 cooker, stove <kuchnia ~DIM:fn #kitchen
za-|płakać 980 to burst into tears <płakać #starting
ketchup 4 ketchup
krwinka 1 blood cell <krew
Czarn|-o-|góra 28 Montenegro <góra ~CMP:compound #black||mountain
za-|program|-ować 10 to program <programować =programować ~ASP:pf
wy-|cierać 25 to wipe, to dry <wytrzeć =wytrzeć ~ASP:ipf
mięta 20 mint
siedem|-dziesiąt|-y 63 seventieth <siedemdziesiąt
pulpit 8 desktop (on a computer); lectern
nie-|wy-|kon|-alny 0 not feasible <wykonać ~ADJ:neg #not|to the end|do|-able
pięćset 307 five hundred
doświadcz|-alny 0 experimental <doświadczyć ~ADJ:ny #experience
zatkać 33 to block, plug =zatykać
u-|pokorz|-yć 14 to humiliate <pokora =upokarzać #make||(verb)
grosz|-ek 23 peas; polka dot <groch ~DIM:m
rujn|-ować 46 to ruin <ruina =zrujnować ~VRB:ować
na-|karmić 41 to feed; to breastfeed <karmić =karmić ~ASP:pf
brzoskwinia 169 peach
do-|dzwonić 253 (się) to get through (on the phone) <dzwonić #as far as
flak 16 gut; (plural) tripe
aplikować 12 to apply (for: o)
ortograf|-iczny 0 spelling <ortografia ~INTL:yczny
Ryga 49 Riga
karnacja 2 complexion
maniera 28 mannerism; (maniery) manners
kopyto 133 hoof
nawiedzać 7 to strike (of a disaster); to haunt =nawiedzić
huśt|-awka 1 swing <huśtać ~SFX:tool #swing|thing for
s-|pragni|-ony 45 thirsty <pragnąć ~PART:ny #done|desire
wy-|hodować 10 to breed, to grow <hodować =hodować ~ASP:pf
arogan|-cki 11 arrogant <arogant ~ADJ:ski #arrogant
na-|brzeż|-e 92 quay, waterfront <brzeg ~NPFX:place #on|shore|(noun)
wy-|lat|-ywać 195 to fly out, take off <latać =wylecieć ~ASP:ipf #out
w-|płacać 7 to pay in <płacić =wpłacić
odżywczy 21 nutritional
za-|pach|-owy 0 scented <zapach ~ADJ:owy
Rumun 53 Romanian (a man) <Rumunia
jęczeć 135 to moan, groan =jęknąć
zbawić 41 to save, to redeem =zbawiać
za-|wieszać 7 to hang up; to suspend; (się) to freeze, to hang (of a computer) <zawiesić =zawiesić ~ASP:ipf
radioaktywny 0 radioactive
wy-|prać 958 to wash (clothes) <prać =prać ~ASP:pf
ogólnoświatowy 0 worldwide, global <światowy
mop 147 mop
ciekły 48 liquid
runąć 146 to collapse, come crashing down
oczywist|-ość 9 something obvious <oczywisty ~SFX:osc
meldować 106 to report; to register (an address) =zameldować
furgonetka 1 van
rzeź|-nik 17 butcher <rzeź ~SFX:nik
mogiła 114 grave (bookish)
łyżwa 248 ice skate
ze-|trzeć 1000 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <trzeć =ścierać #off
zodiak 13 zodiac
mag|-ik 17 magician <magia #|one who
z-|wątpić 183 to begin to doubt, to lose faith (in: w) <wątpić =wątpić ~ASP:pf
gaz|-owany 0 fizzy, sparkling <gazować
z-|gas|-ić 98 to put out, to switch off (a light) <gasić =gasić #done
bez-|stron|-ny 0 impartial <strona ~ADJ:ny
drapać 390 to scratch =podrapać
zupełn|-ość 9 completeness (bookish); (w zupełności) entirely <zupełny ~SFX:osc
wywiesić 98 to hang out, put up (a notice) =wywieszać
przystojn|-iak 17 good-looking man (informal) <przystojny ~SFX:trait #handsome|one who
wy-|susz|-yć 14 to dry <suszyć =suszyć ~ASP:pf
Kore|-ańczyk 17 Korean (a man) <Korea ~SFX:inhab
len 666 flax; linen
przy-|należeć 135 to belong, to be a member (of: do) <należeć
pył|-ek 23 pollen; speck of dust <pył ~DIM:m
ultimatum 52 ultimatum
przyjaciel|-ski 11 friendly <przyjaciel ~ADJ:ski
smarować 12 to spread (butter), grease =posmarować
strzel|-ba 5 shotgun, rifle <strzelać ~SFX:ba #shoot|(noun)
o-|parz|-enie 3 burn, scald <oparzyć ~NOM:vn #|scald
grzebień 115 comb
Szwajcar 29 Swiss (a man) <Szwajcaria
sygnal|-izować 12 to signal <sygnał =zasygnalizować ~VRB:ować
dolec 385 buck, dollar (informal) <dolar
hipotecz|-ny 0 mortgage <hipoteka ~ADJ:ny
kiszony 45 sour, pickled in brine
cytryn|-owy 0 lemon <cytryna ~ADJ:owy
hydraulik 17 plumber
wotum 52 vote (of confidence)
gasnąć 587 to go out (of a light, a fire), to fade =zgasnąć
flet 8 flute
za-|licz|-ka 1 advance payment, deposit <zaliczyć ~NOM:ek #beforehand|count
siedemdziesiąt 227 seventy
eksploatować 12 to exploit, to run (machines)
za-|gadać 119 to start talking to, chat up (informal); (się) to lose oneself in conversation <gadać #starting
braknąć 517 to be lacking, to run out =zabraknąć
lśni|-ący 21 gleaming, shiny <lśnić ~PART:acy
tajemny 6 secret, arcane
osiemdziesiąt 227 eighty
s-|fotograf|-ować 10 to photograph <fotografować =fotografować #done
przy-|wozić 348 to bring (by car, train, plane) <przywieźć =przywieźć ~ASP:ipf
stol|-arz 35 carpenter, joiner <stół ~SFX:arz
dokuczać 562 to tease, to bother; to trouble, to nag (of pain) <dokuczyć =dokuczyć
kompas 4 compass
wrzód 69 ulcer, abscess
przepuszczać 7 to let through; to miss (a chance) =przepuścić
brona 5 harrow
kuć 658 to forge (iron); to cram (for an exam; informal) =wykuć
nie-|przy-|tom|-ny 0 unconscious <przytomny ~ADJ:neg
kur|-ka 1 little hen; chanterelle <kura ~DIM:fn
przy-|smak 13 delicacy, favourite food <smak
prze-|minąć 196 to pass, be over (bookish) <minąć =przemijać #through
nie-|z-|mien|-ny 0 unchanging <zmienny ~ADJ:neg
u-|przedz|-ać 131 to warn (in advance); to forestall <uprzedzić =uprzedzić ~ASP:ipf #||keep …ing
hospicjum 52 hospice
brac|-iszek 76 little brother <brat ~DIM:m #brother|little
wstyd|-liwy 40 shy, bashful; embarrassing <wstyd ~ADJ:liwy
z-|bombard|-ować 10 to bomb, to bombard <bombardować =bombardować ~ASP:pf
po-|kaź|-ny 6 sizeable <pokazać ~ADJ:alny
komfort|-owy 0 comfortable, luxurious <komfort ~ADJ:owy
obłok 13 (small white) cloud
rog|-al 812 croissant, crescent roll <róg #|(noun)
zwierciadło 113 mirror (literary)
farb|-ować 103 to dye <farba =ufarbować ~VRB:ować
od-|stawać 724 to stick out; to differ from the rest <stać #off
dobytek 23 belongings, worldly goods
nie-|log|-iczny 0 illogical <logiczny ~ADJ:neg
tost|-er 51 toaster <tost #|thing that
opęt|-any 0 possessed <opętać ~PART:ny
wiercić 230 to drill; (się) to fidget =wywiercić
za-|kwestion|-ować 10 to question, challenge <kwestionować =kwestionować ~ASP:pf
przekładnia 31 gear, transmission
nie-|korzyść 9 (na niekorzyść) to the disadvantage of <korzyść ~ADJ:neg
miel|-ony 45 minced; (mielony) a minced-meat cutlet <mielić ~PART:ny
fundować 87 to fund; to treat (someone to) =ufundować
zderzyć 108 (się) to collide, to crash (with: z) =zderzać
prze-|prac|-ować 10 to work (for a time); to work through; (się) to overwork <pracować #through
mewa 5 seagull
hulaj|nog|-a 232 scooter, kick scooter <noga ~CMP:compound #run wild!|leg
usprawnić 39 to improve, to make more efficient <sprawny =usprawniać
zakon|-nik 17 monk <zakon ~SFX:nik
hebrajski 11 Hebrew
błądz|-ić 211 to wander, go astray; to err <błąd =zabłądzić #|(verb)
żubr 142 bison (European)
odsłaniać 7 to uncover, to reveal, to unveil <odsłonić =odsłonić
z-|męcz|-yć 14 to tire; (się) to get tired <męczyć =męczyć ~ASP:pf
przeciwpożarowy 0 fire-fighting, fire-prevention <pożar
zdychać 78 to die, be dying (of an animal) =zdechnąć
ze-|stres|-ować 65 to stress somebody out; (się) to get stressed <stresować =stresować #done
raż|-ący 21 glaring, blatant <razić ~PART:acy
za-|radz|-ić 205 to remedy, to do something about (+ dative) <radzić #(faded)
od-|naw|-iać 7 to renew, to renovate <odnowić =odnowić ~ASP:ipf #||keep …ing
pytan|-ko 57 little question (informal) <pytanie ~DIM:fn
piw|-ny 0 beer; hazel (of eyes) <piwo ~ADJ:ny
świerk 13 spruce
przy-|łącz|-ać 38 to attach, to connect; (się) to join in <przyłączyć =przyłączyć ~ASP:ipf #||keep …ing
ogrod|-ni|-ctwo 15 gardening, horticulture <ogrodnik ~SFX:stwo
wór 482 sack
miot|-ła 264 broom <mieść #sweep|thing for
nurek 76 diver
bochenek 19 loaf
dziecię 127 child (old, literary; today dziecko)
wy-|po-|czą|-ć 957 to have a good rest =wypoczywać #to the end|(faded)|rest
nik|-ły 145 faint, slight, very small <niknąć ~PART:ly #fade|that has …
kuch|-ar|-ski 11 cookery <kucharz ~ADJ:ski
krzyż|-ować 12 to cross <krzyż =skrzyżować ~VRB:ować
wielbić 933 to adore, to worship
zniewaga 49 insult
za-|twierdzać 7 to approve, to confirm <zatwierdzić =zatwierdzić ~ASP:ipf #for keeps|make firm
Ruś 290 Rus (the old East Slavic lands)
słab|-nąć 317 to weaken, grow weak <słaby =osłabnąć ~VRB:eć #weak|become
suwerenny 0 sovereign
liceal|-ista 42 secondary-school pupil <liceum #secondary school
nożyce 175 shears, large scissors <nóż
u-|lecz|-yć 14 to cure, to heal (bookish) <leczyć #done
lot|-nik 17 airman <lot ~SFX:nik
zainfekować 10 to infect
ubikacja 2 toilet
od-|notow|-ywać 721 to note, to record <odnotować =odnotować ~ASP:ipf
biern|-ość 9 passivity <bierny ~SFX:osc
karmel 55 caramel
trzy|-dziest|-ka 1 (number) thirty; thirtieth birthday <trzydzieści #||thing
bliźni|-acz|-y 21 twin <bliźniak
teka 22 briefcase, portfolio
pieczarka 1 button mushroom
bez-|cel|-owy 0 pointless <cel ~ADJ:owy
za-|marz|-nąć 238 to freeze (over) <marznąć =zamarzać #over
mdłości 684 nausea
cwany 544 crafty, sly (informal)
błazen 514 clown, fool
za-|imponować 81 to impress <imponować =imponować ~ASP:pf
inwalida 618 disabled person (dated, can offend; today osoba z niepełnosprawnością)
przymocować 10 to fix, fasten (to: do)
s-|poc|-ić 279 (się) to get sweaty <pocić =pocić #done
kuratorium 52 education office (of a region)
woł|-owy 0 beef (made of) <wół ~ADJ:owy
wy-|trzeć 156 to wipe, to dry <trzeć =wycierać #off
usprawn|-ienie 3 improvement (making something work better) <usprawnić ~NOM:vn
groch 73 dried peas
o-|czar|-ować 10 to enchant, to charm <czarować =czarować ~ASP:pf
wydobyć 202 to extract, to get out; to mine; (się) to get out, to come out (of: z) =wydobywać
nie-|wy-|klucz|-ony 45 (niewykluczone, że …) it may well be that …, it cannot be ruled out <wykluczyć ~ADJ:neg #not|out|lock|…-ed
żółt|-ko 57 (egg) yolk <żółty #|thing
śwież|-ość 9 freshness <świeży ~SFX:osc
figa 49 fig
po-|kierować 10 to steer; to run for a while; to direct <kierować #done
ob-|alać 7 to overthrow, topple; to refute <obalić =obalić ~ASP:ipf #over|knock down
z-|modernizować 10 to modernise <modernizować =modernizować ~ASP:pf
pływ|-a|-cki 11 swimming <pływak ~ADJ:ski
wy-|nagrodzić 50 to reward, to compensate, to make up for <nagrodzić =wynagradzać #to the end
charyzmatyczny 0 charismatic
locha 134 sow
przeciw-|działać 18 to counteract, to prevent <działać #against
zenit 8 zenith
płaz 66 amphibian
manifest|-ować 46 to demonstrate, to show <manifest =zamanifestować ~VRB:ować
meld|-unek 23 report; registration (of address) <meldować ~NOM:ek
pępek 19 navel, belly button
żyrafa 5 giraffe
spocząć 854 to rest, to sit down =spoczywać
Duń|-czyk 17 Dane <Dania ~SFX:inhab
pozorny 0 apparent, seeming
kos|-ić 224 to mow <kosa =skosić #|(verb)
po-|żreć 789 to devour <żreć =pożerać #to the end
drążyć 71 to hollow out; to keep probing =wydrążyć
Ślązak 17 Silesian (a man) <Śląsk
przyrządzać 38 to prepare, make (food) =przyrządzić
luk 13 hatch, hold (of a ship or a plane)
rzeź|-nia 31 slaughterhouse <rzeź ~SFX:place
Bułgar 29 Bulgarian (a man) <Bułgaria
karaluch 222 cockroach
sanie 828 sleigh, sledge
botaniczny 0 botanical
arbuz 64 watermelon
wy-|trwać 99 to hold out, to persevere (in: w) <trwać #to the end
protestan|-cki 11 Protestant <protestant ~ADJ:ski
na-|śmiewać 268 (się) to make fun (of: z) <śmiać #(faded)
tulipan 148 tulip
po-|żegn|-alny 0 farewell <pożegnać ~ADJ:ny #done|bless
szczypta 20 a pinch (of salt)
wymazać 954 to erase, rub out =wymazywać
rod|-owy 0 family, ancestral <ród ~ADJ:owy
kasj|-er 29 cashier <kasa #|one who
wymrzeć 281 to die out =wymierać
wy-|generować 10 to generate, to produce <generować =generować ~ASP:pf
goić 400 (się) to heal =zagoić
mężatka 1 married woman <mąż
słoma 5 straw
pił|-eczka 1 little ball <piłka ~DIM:fn
głaskać 591 to stroke, pat =pogłaskać
rwać 820 to tear, to pluck =porwać
awokado 36 avocado
rugby 36 rugby
siku 36 wee (a child’s word: chcę siku, zrobić siku) <sikać
za-|apel|-ować 969 to appeal (to: do, for: o) <apelować =apelować ~ASP:pf
hawaj|-ski 11 Hawaiian <Hawaje ~ADJ:ski
mniemać 123 to believe, to suppose (bookish)
wy-|cier|-aczka 1 doormat; windscreen wiper <wycierać #off|rub|thing for
pod-|por|-a 200 support, prop <podeprzeć ~NOM:zero #under|push
ukłon 4 bow (of the head or body); (in the plural) regards
szlaban 4 barrier; grounding (as a punishment)
Belg 187 Belgian (a man) <Belgia
wiesz|-ak 16 hanger, coat rack <wieszać #|thing
prze-|mijać 78 to pass, be fleeting (bookish) <mijać =przeminąć #through
policj|-ant|-ka 1 policewoman <policjant ~SFX:fem #police|one who|female
osiem|-dziesiąt|-y 63 eightieth <osiemdziesiąt
wz-|burz|-yć 14 to agitate, outrage <burzyć =wzburzać #up
s-|tęp|-ić 41 to blunt; (się) to go blunt <tępić #done
za-|chęc|-ający 21 encouraging, inviting <zachęcać ~PART:acy
po-|dążyć 108 to follow, to head (for) <dążyć =podążać #off|head for
szorty 75 shorts
rajstopy 84 tights
na-|trafić 702 to come across, to hit upon (na) <trafić =natrafiać #onto
za-|truć 102 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <truć =zatruwać #done
na-|dążyć 82 to keep up (with: za) <dążyć =nadążać
za-|baw|-iać 18 to entertain <zabawić =zabawić ~ASP:ipf #||keep …ing
w-|skak|-iwać 463 to jump in, hop on <wskoczyć =wskoczyć ~ASP:ipf
wanili|-owy 0 vanilla <wanilia ~ADJ:owy
afgań|-ski 11 Afghan <Afganistan ~ADJ:ski
mgnienie 3 (w mgnieniu oka) in the blink of an eye
s-|kry|-ty 117 secretive <skryć ~PART:ny #done|cover, hide
do-|równ|-ywać 195 to equal, to be a match for <dorównać =dorównać ~ASP:ipf
miesiącz|-ka 1 (menstrual) period <miesiąc #month|thing
u-|rywać 38 to tear off; to break off; (się) to come off <urwać =urwać ~ASP:ipf
piask|-ownica 24 sandpit <piasek #|thing
tabel|-ka 1 small table (of figures), grid <tabela ~DIM:fn
lombard 30 pawnshop
Helsinki 125 Helsinki
po-|jeździć 769 to ride or drive for a while <jeździć #a while
apogeum 52 peak, height (of a crisis, of fame)
warmiński 11 of Warmia (a region in the north)
sygnaliz|-acja 2 signalling, signals; traffic lights <sygnalizować ~INTL:cja
o-|trzeć 156 to wipe away; to graze; (się) to rub, to brush (against: o) <trzeć =ocierać #away
kapać 411 to drip
gośc|-in|-n|-ość 9 hospitality <gościnny ~SFX:osc
gołąb|-ek 110 little pigeon; (gołąbki) stuffed cabbage rolls <gołąb ~DIM:m
ocierać 18 to wipe away; to graze; (się) to rub, to brush (against: o) =otrzeć
otyły 128 obese <tyć
pasjon|-ować 157 to fascinate; (się) to be passionate about <pasja ~VRB:ować
s-|klasyfikować 10 to classify <klasyfikować =klasyfikować ~ASP:pf
pode-|przeć 759 to prop up, to support; (się) to lean (on a stick) <przeć =podpierać #under|push
w-|trącić 70 to throw in (a remark); (się) to interfere <trącić =wtrącać #in
wegetarianin 151 vegetarian
wędka 1 fishing rod
przyrządzić 50 to prepare, make (food) =przyrządzać
powierzchowny 6 superficial
ode-|tch|-nąć 83 to take a breath; to breathe a sigh of relief <dech =oddychać #(faded)|breath|(verb)
nie-|kompetentny 0 incompetent <kompetentny ~ADJ:neg
brokuł 37 broccoli
archeologia 2 archaeology
we-|pchnąć 90 to push in, stuff in; (się) to push in, to jump the queue <pchnąć =wpychać #in
przysiąc 806 to swear, to vow =przysięgać
za-|sil|-ić 47 to power, to supply, to feed <siła =zasilać #make||(verb)
śliski 11 slippery
łudzić 211 to delude; (się) to have illusions
rampa 5 ramp, loading platform
Żyd|-ówka 1 Jewish woman <Żyd ~SFX:fem #Jew|female
klaskać 637 to clap
po-|wierz|-ać 7 to entrust <powierzyć =powierzyć ~ASP:ipf #||keep …ing
gramatycz|-ny 0 grammatical <gramatyka ~ADJ:ny
o-|ślep|-ić 41 to blind, dazzle <ślepy =oślepiać ~VRB:ić #make
pastwisko 61 pasture
miejsc|-ówka 1 seat reservation (on a train); (informal) a good spot, place <miejsce
za-|protest|-ować 93 to protest <protestować =protestować ~ASP:pf
skąpy 40 stingy; scanty
takt 8 tact; beat, bar (in music)
zwalać 25 to knock down; to put (the blame) on (informal) =zwalić
walec 231 cylinder; steamroller
szkl|-arnia 31 greenhouse <szkło ~SFX:place
prost|-ować 12 to straighten; to put right (an error) <prosty =wyprostować ~VRB:ić #straight|make
różdżka 1 wand
wy-|los|-ować 10 to draw (lots), pick at random <losować =losować ~ASP:pf #|lot
mścić 699 (się) to take revenge =zemścić
Karpaty 84 the Carpathians
roz-|jaśn|-ić 39 to brighten, lighten; (się) to brighten up, to clear <jasny =rozjaśniać ~VRB:ić #make
morela 2 apricot
Kaszuby 84 Kashubia (the lake country near Gdańsk)
bież|-nia 31 running track; treadmill <bieg ~SFX:place
do-|równ|-ać 99 to equal, to match up to <równy =dorównywać #up to||(verb)
mrugać 18 to blink, to wink =mrugnąć
kichać 54 to sneeze =kichnąć
za-|skarż|-yć 14 to challenge (a ruling), to appeal against <skarżyć =zaskarżać
hojny 6 generous
jedn|-o-|dni|-owy 0 one-day <dzień ~CMP:number #one||day
zaczepiać 7 to hook, catch (on); to accost =zaczepić
prze-|winąć 139 to rewind, to scroll; to change (a baby) <wić =przewijać #over again
siostrz|-enica 24 niece (a sister’s daughter) <siostra #sister|daughter of
my|-dl|-any 0 soap (as in soap bubble) <mydło #||(adjective)
aula 2 assembly hall
dziedziczny 0 hereditary
blondyn 53 blond man
rycz|-eć 135 to roar; to bawl <ryk #|(verb)
bufet 8 buffet, snack bar
obroża 163 (dog) collar
namiot|-owy 0 tent, for tents <namiot ~ADJ:owy
drwić 306 to mock, jeer (at: z) =zadrwić
za-|mraż|-arka 1 freezer <zamrażać ~SFX:tool
satysfakcjon|-ujący 21 satisfying <satysfakcjonować ~PART:acy
prze-|giąć 346 to go too far (informal); to bend <giąć =przeginać #too much
pośmiewisko 61 laughing stock <śmiać
karawana 5 caravan (of camels), convoy
czesne 379 tuition fee
imbir 26 ginger
drwal 116 woodcutter, lumberjack
wy-|trzyma|-ły 128 tough, durable <wytrzymać #||…-ed
wy-|kąp|-ać 272 to bath, to bathe; (się) to have a bath <kąpać =kąpać ~ASP:pf
uderz|-ający 21 striking <uderzać ~PART:acy
rachu|-ba 5 calculation, count <rachunek ~SFX:ba #count|(noun)
liz|-ak 16 lollipop <lizać #|thing
do-|piln|-ować 81 to see to it, to make sure (it gets done) <pilnować #done
pasywny 6 passive
pieter 405 fright (informal; only in: mieć pietra, to be scared stiff)
bez-|sens 4 nonsense, pointlessness <sens ~ADJ:neg
mięt|-owy 0 mint <mięta ~ADJ:owy
klin 64 wedge; hair of the dog (a drink against a hangover, informal)
rozbój 94 robbery
u-|czu|-l|-enie 3 allergy <uczulić ~NOM:vn
po-|kłócić 279 (się) to quarrel, argue <kłócić =kłócić ~ASP:pf
Bratysława 5 Bratislava
mandarynka 1 mandarin, tangerine
wy-|czerpać 182 to exhaust, to use up; (się) to run out, to be used up <czerpać =wyczerpywać #to the end
zacisnąć 179 to tighten, clench =zaciskać
z-|bankrut|-ować 65 to go bankrupt <bankrutować =bankrutować #done
osobliwy 40 peculiar
interpunkcja 2 punctuation
posag 13 dowry
strugać 54 to whittle; to peel
srogi 477 severe, stern
o-|strzelać 33 to fire at, to shell <strzelać #all over
pościelić 783 to make (a bed) =ścielić
dyrygent 44 conductor (of an orchestra)
z-|manipulować 10 to manipulate <manipulować =manipulować ~ASP:pf
meteor 26 meteor
plansz|-owy 0 board (of games) <plansza ~ADJ:owy
od-|śwież|-ać 236 to refresh, freshen up <odświeżyć =odświeżyć ~ASP:ipf #||keep …ing
mal|-ec 423 little boy, small child <mały ~SFX:agent
czkawka 1 hiccups
gniew|-ać 27 to anger; (się) to be angry (with: na) <gniew =rozgniewać #|(verb)
Andersen 58 Andersen (a surname)
s-|kłamać 337 to lie, tell lies <kłamać =kłamać ~ASP:pf
krw|-o-|tok 13 haemorrhage <krew ~CMP:compound #blood||flow
wejrzenie 3 look, glance (old word; od pierwszego wejrzenia: at first sight)
gwar 26 hubbub, hum of voices
po-|niż|-yć 14 to humiliate <niski =poniżać ~VRB:ić #make|low|make
pod-|palać 38 to set fire to, to set alight <podpalić =podpalić ~ASP:ipf #under|burn
klacz 72 mare
klima 5 air conditioning (informal)
stabil|-izować 12 to stabilise; (się) to settle, to become stable <stabilny =ustabilizować ~VRB:ować
żur|-ek 23 sour rye soup <żur ~DIM:m
Austral|-ijczyk 17 Australian (a man) <Australia ~SFX:inhab
wstręt|-ny 6 disgusting, nasty <wstręt ~ADJ:ny
nie-|etycz|-ny 0 unethical <etyczny ~ADJ:neg
płukać 757 to rinse =wypłukać
Gabriel|-a 2 a woman’s name <Gabriel
wy-|ssać 130 to suck out <ssać =wysysać
po-|bieg|-ać 119 to run for a while, go for a run <biegać #for a while||(verb)
sofa 5 sofa, couch
Szkot 44 Scot, Scotsman <Szkocja
Himalaje 226 the Himalayas
wz-|rusz|-enie 3 emotion, being moved <wzruszyć ~NOM:vn
migrena 5 migraine
za-|nie-|db|-ywać 140 to neglect <zaniedbać =zaniedbać ~ASP:ipf
integrować 12 to integrate =zintegrować
toż|sam|-y 0 identical <sam ~CMP:compound #that very|same
z-|wiast|-ować 46 to herald, to announce <wieść #(faded)|news
u-|dekorować 10 to decorate <dekorować =dekorować ~ASP:pf
borówka 1 blueberry; lingonberry
krępować 12 to embarrass, inhibit; to tie up; (się) to feel shy =skrępować
za-|gęśc|-ić 79 to thicken <gęsty =zagęszczać ~VRB:ić #make
prze-|drz|-eć 281 to tear; (się) to fight one’s way through <drzeć =przedzierać #through|tear|(verb)
wy-|głup|-iać 54 (się) to fool around <wygłupić =wygłupić ~ASP:ipf #||keep …ing
reklam|-ówka 1 plastic carrier bag; advert <reklama
wpychać 38 to push in, stuff in; (się) to push in, to jump the queue =wepchnąć
teraź|-n|-iejszy 138 present, current <teraz #||of …
zadzierać 25 to pull up; to mess (with: z) =zadrzeć
emocjon|-ujący 21 exciting, thrilling <emocjonować ~PART:acy #emotion
jaskółka 1 swallow (bird)
zaciskać 18 to tighten, clench =zacisnąć
nakłaniać 38 to persuade, induce =nakłonić
za-|puścić 79 to grow (a beard, one’s hair); to neglect <puścić =zapuszczać #(faded)
prasować 87 to iron =wyprasować
położna 208 midwife
ślad|-owy 0 trace (as in trace amounts) <ślad ~ADJ:owy
pożerać 7 to devour =pożreć
za-|barw|-ienie 3 colouring, tint <barwa #slightly, over||(noun)
lemoniada 34 lemonade
po-|myśl|-ny 6 favourable, successful <myśl ~ADJ:ny #according to|thought
o-|podatk|-ować 10 to tax, to impose a tax on <podatek =opodatkowywać ~VRB:ować #put on|tax
wy-|kańcz|-ać 7 to finish off; to wear out <wykończyć =wykończyć ~ASP:ipf #||keep …ing
syren|-ka 1 little mermaid <syrena ~DIM:fn
motel 55 motel
narc|-iarz 35 skier <narta ~SFX:arz
z-|wy-|miot|-ować 81 to vomit <wymiotować =wymiotować ~ASP:pf
rynna 198 gutter (on a roof)
szelki 125 braces (for trousers); harness (for a dog)
kiwi 36 kiwi fruit
roz-|wiać 207 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) <wiać =rozwiewać #apart
konsultować 12 to consult; (się) to ask the advice, to talk it over (with: z) =skonsultować
rozkosz|-ować 106 (się) to delight in, to revel in <rozkosz ~VRB:ować
literat 44 man of letters, writer
wy-|kreślić 47 to cross out; to plot <kreślić =wykreślać #out
cholesterol 55 cholesterol
popychać 7 to push, jostle =popchnąć
wazon 4 vase
zadyma 5 brawl, commotion (informal)
bez-|kar|-ny 0 unpunished <kara ~ADJ:ny
nie-|wol|-nic|-a 24 slave (a woman) <niewolnik
nie-|chęt|-ny 0 reluctant, unwilling <chętny ~ADJ:neg
bób 213 broad beans
nie-|ruch|-omy 0 motionless <ruchomy #not||(adjective)
u-|smażyć 14 to fry <smażyć =smażyć ~ASP:pf
pstrąg 60 trout
za-|demonstrować 10 to demonstrate <demonstrować =demonstrować ~ASP:pf
na-|biał 37 dairy products and eggs <biały #(faded)|white
po-|pytać 119 to ask around <pytać #one by one
roz-|dziel|-czy 21 distributing, distribution (as in a control panel) <rozdzielić #||(adjective)
po-|wiad|-am|-iać 7 to notify, to inform <powiadomić =powiadomić ~ASP:ipf #|||keep …ing
wy-|burz|-yć 14 to demolish, pull down <burzyć =wyburzać #to the end
nie-|łatwy 0 not easy <łatwy ~ADJ:neg
melon 147 melon
niezauważony 45 unnoticed <zauważyć
chc|-iwy 40 greedy <chcieć #|(adjective)
rekrutować 12 to recruit =zrekrutować
pietruszka 1 parsley; parsley root
o-|świadcz|-yny 84 proposal (of marriage) <oświadczyć #||(noun)
fiasko 61 fiasco
połknąć 90 to swallow =połykać
modła 264 manner, fashion (na … modłę)
wy-|giąć 346 to bend (out of shape); (się) to bend, to get bent <giąć =wyginać #out
migdał 37 almond
gąsienica 24 caterpillar
posiąść 778 to acquire, come to possess (bookish)
żen|-ić 1024 (się) to get married (of a man) <żona =ożenić #|(verb)
zlecać 7 to commission, to assign, to order (work) <zlecić =zlecić
opętać 33 to possess (of a demon, an idea)
parz|-yć 71 to burn, to scald; to brew <para =oparzyć #steam|(verb)
agonia 2 death throes, the last moments before death
przy-|lot 8 arrival (by air) <przylecieć ~NOM:zero
Japon|-ka 1 Japanese (woman) <Japończyk ~SFX:fem
bałwan 66 snowman; blockhead
dekorować 12 to decorate =udekorować
za-|burz|-yć 14 to disturb, upset <burzyć =zaburzać #done
siedemset 837 seven hundred
przezwisko 61 nickname (mostly unkind)
kłuć 199 to prick, to sting; (się) to prick oneself =ukłuć
wy-|pędzić 50 to drive out, to expel <pędzić =wypędzać #out
tęp|-ić 894 to stamp out, to fight (pests, faults); to blunt <tępy ~VRB:ić
sporadyczny 0 sporadic, occasional
keczup 4 ketchup
serwetka 1 napkin
goryl 262 gorilla
szach|-ownica 24 chessboard <szachy #|thing
prze-|chować 33 to store, to keep <chować =przechowywać #through|keep
pisk 13 squeal, squeak
rozpalać 38 to light (a fire) =rozpalić
prze-|brnąć 83 to wade through, to struggle through (przez) <brnąć #through
za-|prac|-ować 65 to earn, work for <pracować #gaining by it
pluszowy 0 plush (as in teddy bear)
praw|-o-|sław|-ie 67 Orthodoxy (Eastern Church) <sława ~CMP:compound #right||glory|(noun)
zdumieć 994 to astonish =zdumiewać
powtór|-ny 0 repeated, second <powtórzyć ~ADJ:ny
mól 698 clothes moth, food moth; (mól książkowy) bookworm
aptecz|-ka 1 first-aid kit <apteka ~DIM:fn
we-|jś|-ci|-ówka 1 ticket without a seat (in a theatre) <wejście
zalecić 70 to recommend, to advise =zalecać
po-|ślub|-ny 0 after the wedding (podróż poślubna: honeymoon) <ślub ~NPFX:time #after|wedding|of …
omlet 8 omelette
krasnoludek 355 dwarf (in fairy tales)
do-|ładować 10 to top up (a phone) <ładować =doładowywać #extra
porażać 18 to paralyse, to shock (electricity) <porazić =porazić
po-|dwórz|-e 92 yard, courtyard <dwór #by
kowboj 378 cowboy
węgl|-o-|wod|-an 4 carbohydrate <węgiel ~CMP:compound #carbon||water
roz-|pędzić 50 to disperse (a crowd); (się) to pick up speed <pędzić =rozpędzać #apart
tenis|-ista 42 tennis player <tenis ~INTL:ista
krów|-ka 1 little cow; a soft fudge <krowa ~DIM:fn
pod-|skoczyć 82 to jump up <skoczyć =podskakiwać
u-|czu|-l|-ony 45 allergic (to: na); sensitive <uczulić ~PART:ny
wari|-ować 322 to go crazy, act crazy <wariat =zwariować ~VRB:ować #mad
bosy 0 barefoot
paranormalny 0 paranormal
wymknąć 83 (się) to slip out =wymykać
odgadnąć 238 to guess (rightly) =odgadywać
przy-|cisnąć 179 to press (down, against) <cisnąć =przyciskać #onto
prze-|sądz|-ić 240 to settle, to decide (the outcome) <sądzić =przesądzać #beforehand
rozgrzewać 18 to warm (something) up; (się) to warm up =rozgrzać
miar|-ka 1 measuring cup or tape <miara ~DIM:fn
wy-|kuć 102 to learn by heart, cram (informal); to forge <kuć =kuć #to the end
strzyk|-awka 1 syringe <strzykać ~SFX:tool #squirt|thing for
z-|gnić 155 to rot <gnić =gnić #done
manualny 0 manual
przy-|tul|-ny 6 cosy <przytulić ~ADJ:ny
tajfun 4 typhoon
macocha 134 stepmother
rozwaga 49 careful thought, prudence
cappuccino 36 cappuccino
zł|-o-|czyń|-ca 43 evildoer, criminal <czynić ~CMP:compound #evil||do
chrapać 368 to snore
o-|późn|-iać 7 to delay, to hold up; (się) to be delayed, to be running late <opóźnić =opóźnić ~ASP:ipf #||keep …ing
remont|-ować 12 to renovate, redecorate <remont =wyremontować ~VRB:ować
tkać 123 to weave =utkać
przeciw-|słonecz|-ny 0 sun (as in sunglasses, sun cream) <słoneczny ~NPFX:degree #|sun|(adjective)
broszka 1 brooch
zawładnąć 90 to take possession (of)
dzban|-ek 19 jug, pot (for tea or coffee) <dzban ~DIM:m
chlew 246 pigsty; (figurative) mess
zamarzać 18 to freeze (over) =zamarznąć
sol|-ić 850 to salt <sól =posolić #|(verb)
barbarzyń|-stwo 15 barbarity <barbarzyńca ~SFX:stwo
z|martwych|w-|stać 344 to rise from the dead <wstać #from|the dead|up|stand
zarażać 18 to infect; (się) to catch (an illness) <zarazić =zarazić
mielić 192 to grind, to mince =zmielić
rod|-owity 63 native, born and bred <rodowy #birth, kin|(adjective)
dorsz 172 cod
śmiertel|-nik 17 mortal (a human being) <śmiertelny ~SFX:nik
osłonić 329 to shield =osłaniać
gon|-iec 401 messenger; bishop (in chess) <gonić ~SFX:agent
wy-|przedać 959 to sell out, to sell off <sprzedać =wyprzedawać #to the end|sell
pod-|wyż|-sz|-ać 7 to raise, to increase; (się) to rise, to go up <podwyższyć =podwyższyć ~ASP:ipf #up|high||keep …ing
hurt|-ownia 31 wholesaler’s, cash and carry <hurt ~SFX:place
zaraźliwy 40 contagious
wz-|ruszać 18 to move, to touch (somebody’s feelings); (się) to be moved; (ramionami) to shrug <wzruszyć =wzruszyć ~ASP:ipf #up|move
oznajmiać 131 to announce, declare =oznajmić
wy-|ginąć 146 to die out, become extinct <ginąć #to the end
narcyz 148 daffodil, narcissus; narcissist
pod-|szy|-wać 18 to line (a garment); (się) to pass oneself off as (somebody: pod) <podszyć =podszyć ~ASP:ipf #under|sew|keep …ing
szew|-c 880 shoemaker <szyć #sew|one who
dwu|osob|-owy 0 for two, double (of a room) <osoba ~CMP:number #two|person
przy-|tyć 155 to put on weight <tyć =tyć #on
oper|-owy 0 opera <opera ~ADJ:owy
glon 4 alga (mostly plural: glony)
odprężyć 14 (się) to relax, unwind =odprężać
mani|-ak 17 maniac, fanatic <mania #mania|one who
kołysać 647 to rock (somebody, something); (się) to rock, sway
światł|-ość 9 light, radiance (literary) <światło ~SFX:osc
relaks|-ować 153 to relax somebody; (się) to relax <relaks =zrelaksować ~VRB:ować
ośmiornica 24 octopus <osiem
imprez|-ować 111 to party <impreza ~VRB:ować
o-|grodzić 50 to fence, to fence in <grodzić =ogradzać #around
napełniać 7 to fill =napełnić
skowronek 110 lark
żeber|-ko 57 spare rib; little rib <żebro ~DIM:fn
prze-|sąd 30 superstition; prejudice <przesądzić ~NOM:zero #beforehand|judgement
pod-|słuch|-iwać 109 to eavesdrop on <podsłuchać =podsłuchać ~ASP:ipf
pamięt|-ny 6 memorable <pamięć ~ADJ:ny
owcz|-y 21 sheep’s <owca ~ADJ:animal #sheep|of …
deptać 556 to tread, trample =podeptać
u-|praw|-n|-iać 78 to entitle, to authorise <uprawnić =uprawnić ~ASP:ipf #|||keep …ing
s-|konsultować 10 to consult; (się) to ask the advice, to talk it over (with: z) <konsultować =konsultować ~ASP:pf
formuł|-ować 87 to formulate, to word <formuła =sformułować ~VRB:ować
lokować 12 to place, to invest =ulokować
mundur|-ek 19 school uniform <mundur ~DIM:m
lew|-o-|ręcz|-ny 0 left-handed <ręka ~CMP:compound #left||hand
dziewięćdziesiąt 227 ninety
majestat 8 majesty
tuńczyk 60 tuna
ciec 532 to flow, to leak
knuć 199 to plot, scheme =uknuć
rekomendować 12 to recommend =zarekomendować
sześcioro 250 six (children, or a mixed group) <sześć
wy-|rzeź|-b|-ić 39 to sculpt, to carve (and finish) <rzeźbić =rzeźbić ~ASP:pf
w-|liczyć 14 to include, to count in <liczyć =wliczać #in
od-|liczyć 14 to count off; to deduct <liczyć =odliczać #away
eksport|-ować 12 to export <eksport ~VRB:ować
prze-|lat|-ywać 195 to fly over, to fly through, to fly past <przelecieć =przelecieć ~ASP:ipf
za-|chwycić 70 to delight, to enchant, to thrill <chwycić =zachwycać #for keeps
toast 88 toast (to somebody’s health)
żyrandol 137 chandelier
lęk|-ać 91 (się) to fear, dread (bookish) <lęk #|(verb)
za-|męż|-ny 0 married (of a woman) ~ADJ:ny #behind|husband
góral|-ski 11 highlander’s, of the Polish highlands <góral ~ADJ:ski
namiętny 6 passionate
po-|błogosławić 41 to bless <błogosławić =błogosławić ~ASP:pf
do-|pomóc 564 to help out, to lend a hand <pomóc #up to
od-|budow|-ywać 68 to rebuild, to restore <odbudować =odbudować ~ASP:ipf
pech|-owy 0 unlucky <pech ~ADJ:owy
desk|-o-|rol|-ka 1 skateboard <deska ~CMP:compound #board||roll
czesać 549 to comb; (się) to comb one’s hair =uczesać
mroź|-ny 6 frosty <mróz ~ADJ:ny
klęczeć 135 to be kneeling
u-|giąć 346 to bend; (się) to give way <giąć =uginać #(faded)
kolej|-arz 35 railway worker <kolej ~SFX:arz #railway|one who
wy-|mier|-ać 78 to die out <wymrzeć =wymrzeć ~ASP:ipf #to the end|die|keep …ing
o-|chłodz|-ić 50 to cool; (się) to get colder <chłodzić =ochładzać #done
kisiel 361 thin fruit jelly, a starch dessert
po-|łykać 38 to swallow <łykać =połknąć #(faded)
chybić 41 to miss (a target) =chybiać
wy-|w-|nios|-k|-ować 65 to conclude, to infer <wnioskować =wnioskować ~ASP:pf
Wietnam|-czyk 17 Vietnamese (a man) <Wietnam ~SFX:inhab
fartuch 170 apron
pleść 752 to weave, to braid; to babble =zapleść
czter|-dziest|-y 77 fortieth <czterdzieści
wy-|negocjować 10 to negotiate <negocjować =negocjować ~ASP:pf
przebaczyć 14 to forgive =przebaczać
czterysta 382 four hundred
lataw|-iec 663 kite (the toy) <latać #fly|thing that
topnieć 896 to melt (of snow or ice) =stopnieć
żebrać 1022 to beg
roz-|czarow|-ywać 816 to disappoint; (się) to be disappointed <rozczarować =rozczarować ~ASP:ipf
drzemać 570 to doze =zdrzemnąć
Zagrzeb 275 Zagreb
Rosjan|-ka 1 Russian (woman) <Rosjanin ~SFX:fem
roz-|praw|-ka 1 essay (at school) <rozprawa ~DIM:fn
ulżyć 460 to relieve, to bring relief to (ulżyło mi: I felt relieved) <lekki
statua 859 statue
roz-|kwitać 78 to blossom, flourish <kwitnąć =rozkwitnąć #starting
hipoteka 22 mortgage
kawał|-ecz|-ek 19 little bit <kawałek ~DIM:m
skrzypek 76 violinist <skrzypce
wykrzykiwać 109 to shout out =wykrzyknąć
meduza 5 jellyfish
u-|szkadz|-ać 7 to damage, to injure <uszkodzić =uszkodzić ~ASP:ipf #||keep …ing
tankować 12 to fill up with petrol =zatankować
recesja 2 recession
Kaszub 53 Kashubian (a man) <Kaszuby
w-|dych|-ać 38 to breathe in, to inhale #in|breathe|(verb)
ślusarz 35 locksmith
zagorzały 128 ardent, staunch
flirtować 46 to flirt
całus 66 kiss <całować
łydka 1 calf (of the leg)
frustrować 157 to frustrate =sfrustrować
s-|krępować 10 to tie up; to hamper <krępować =krępować #done|tie up
izolatka 1 isolation room
za-|db|-any 0 well-kept, neat <zadbać ~PART:ny
sęp 66 vulture
przesiadywać 269 to sit for hours, hang out
wapno 15 lime (the mineral)
u-|praszcz|-ać 18 to simplify <uprościć =uprościć ~ASP:ipf #||keep …ing
za-|ład|-unek 23 loading <załadować #full|load|(noun)
nie-|dogodn|-ość 9 inconvenience <niedogodny ~SFX:osc
wstręt 8 disgust
s-|top|-ić 41 to melt (something down); (się) to melt <topić =topić #done|melt|(verb)
zawiły 128 intricate, convoluted
prze-|ocz|-yć 14 to overlook <oko =przeoczać #past||(verb)
surów|-ka 1 raw vegetable salad <surowy #|thing
szpieg|-ować 12 to spy (on) <szpieg ~VRB:ować
lokum 673 place to live, lodgings
do-|sta|-tecz|-ny 0 sufficient; satisfactory (school mark 3) <dostatek ~ADJ:ny #enough|stand
pchła 264 flea
sam|-o-|lub|-ny 0 selfish <lubić ~CMP:compound #oneself||like
tłocz|-yć 71 (się) to crowd, to throng; to press, to pump <tłok #|(verb)
wzdychać 25 to sigh =westchnąć
u-|warunk|-ować 10 to condition, make dependent <warunek ~VRB:ować #make
cukinia 2 courgette, zucchini
wy-|biel|-ać 78 to whiten, to bleach <wybielić =wybielić ~ASP:ipf #||keep …ing
paczkomat 8 parcel locker <paczka
strzęp 4 shred, scrap
zł|-ośc|-ić 1009 to make angry; (się) to be angry (with: na) <złość =zezłościć #||(verb)
wy-|czuć 155 to sense, to feel, to detect <czuć =wyczuwać #out
w-|łazić 940 to climb in, get in (informal) <łazić =wleźć #in
nie-|z-|decydow|-any 0 undecided, indecisive <zdecydowany ~ADJ:neg
z-|giąć 1002 to bend, fold <giąć =zginać #done
u-|przedz|-ić 50 to warn (in advance); to forestall <przed =uprzedzać #(faded)||(verb)
nie-|parz|-ysty 77 odd (of a number) <parzysty ~ADJ:neg
zapuszczać 25 to grow (a beard, one’s hair); to neglect =zapuścić
o-|ciepl|-ać 236 to warm; to insulate; (się) to get warmer <ocieplić =ocieplić ~ASP:ipf #||keep …ing
zginać 7 to bend, fold =zgiąć
żołądk|-owy 0 stomach, gastric <żołądek ~ADJ:owy
wnikliwy 40 penetrating, thorough
żal|-ić 1020 (się) to complain, to pour out one’s grief <żal #|(verb)
gwizdać 611 to whistle =zagwizdać
szczypce 876 pliers, tongs; claws (of a crab)
administrować 12 to administer, to manage
przeciekać 78 to leak =przeciec
holować 12 to tow
szarlotka 1 apple cake
małż 172 mussel, clam
kamyk 16 pebble <kamień
tknąć 350 to touch (at all)
dziewiętnaście 161 nineteen
u-|satysfakcjon|-ować 10 to satisfy <satysfakcjonować =satysfakcjonować #done
ś-|cierać 7 to wipe off, to rub out; to grate; (się) to rub off, to wear off; to clash (with: z) <zetrzeć =zetrzeć ~ASP:ipf #off
dziw|-ak 17 eccentric, odd person <dziwny ~SFX:trait #odd|one who
zażenowany 0 embarrassed
improwizować 12 to improvise =zaimprowizować
gulasz 85 goulash
imitacja 2 imitation
stukać 18 to knock, to tap =stuknąć
sylaba 5 syllable
do-|pasow|-ywać 68 to fit, to match, to adjust <dopasować =dopasować ~ASP:ipf
stroić 863 to dress (somebody) up; to tune (an instrument); (się) to dress up
wędkarz 35 angler
grzej|-nik 16 radiator, heater <grzać ~SFX:nik
łyknąć 89 to gulp, take a sip =łykać
Francuz|-ka 1 Frenchwoman <Francuz ~SFX:fem
chwil|-eczka 1 (just a) moment <chwilka ~DIM:fn
szes|-na-|-st|-y 77 sixteenth <szesnaście
parz|-ysty 77 even (of a number) <para ~ADJ:aty #pair|(adjective)
grzesz|-yć 403 to sin <grzech =zgrzeszyć #|(verb)
węgorz 172 eel
węch 73 sense of smell
łatw|-izna 112 something easy, a doddle <łatwy #|(noun)
rdza 163 rust
za-|pukać 119 to knock (at a door) <pukać =pukać ~ASP:pf
s-|tłuc 343 to break, to smash (glass); (się) to get broken <tłuc =tłuc #done|smash
wy-|czerp|-ywać 269 to exhaust, to use up; (się) to run out, to be used up <wyczerpać =wyczerpać ~ASP:ipf
wy-|gadać 33 to blurt out; (się) to let the cat out of the bag <gadać #out
o-|dzi|-ać 266 to clothe, to dress (formal) =odziewać #around|dress|(verb)
bez-|czyn|-ność 9 inactivity <bezczynny ~SFX:osc #without|act
Portugal|-czyk 17 Portuguese (a man) <Portugalia ~SFX:inhab
widz|-ialny 0 visible <widzieć ~ADJ:alny
mikro-|fal|-a 80 microwave <fala #tiny|wave
kręgle 154 ninepins, bowling
pięcioro 250 five (children, or a mixed group) <pięć
lśnić 256 to gleam, sparkle
chylić 530 to bend, to bow (one’s head)
umykać 91 to escape, slip away =umknąć
po-|lep|-sz|-ać 18 to improve; (się) to get better, to improve <polepszyć =polepszyć ~ASP:ipf #|||keep …ing
czter|-na-|-st|-y 77 fourteenth <czternaście
kolebka 1 cradle
uszczęśliwiać 54 to make happy =uszczęśliwić
pod-|grzać 207 to heat up <grzać =podgrzewać #up
spryt 8 cleverness, cunning
lepić 668 to mould, to shape (clay, snow, dumplings); (się) to stick =ulepić
jęczmień 115 barley; stye
analfabeta 100 illiterate person
kolekcjon|-ować 87 to collect (as a hobby) <kolekcja ~VRB:ować
po-|rząd|-k|-ować 12 to tidy, to put in order <porządek =uporządkować ~VRB:ować #along|row|thing
nordycki 11 Nordic
ormiań|-ski 11 Armenian <Ormianin ~ADJ:ski
islandz|-ki 11 Icelandic <Islandia ~ADJ:ski
kufel 177 beer mug
tyć 907 to put on weight =przytyć
różn|-ic|-ować 12 to differentiate, to diversify <różnica =zróżnicować ~VRB:ować
cieśla 536 carpenter
romański 11 Romance; Romanesque
grill|-ować 103 to barbecue <grill ~VRB:ować
za-|kłopot|-ać 976 to embarrass, to disconcert <kłopot #make|trouble|(verb)
kubeł 657 bucket, bin
użalać 54 (się) to feel sorry (for: nad) <żal
mięcz|-ak 367 weakling, softie; mollusc <miękki ~SFX:trait #soft|one who
spychać 38 to push off, push down =zepchnąć
ewakuac|-yjny 0 evacuation, emergency (as in emergency exit) <ewakuacja ~INTL:yjny
prze-|cen|-a 5 price cut, sale <przecenić #over again
sześcienny 0 cubic
u-|nie-|ruchom|-ić 41 to immobilise <nieruchomy ~VRB:ić #make|not|movable
owijać 7 to wrap <owinąć =owinąć
przymykać 25 to half-close =przymknąć
u-|chwalać 38 to pass, to adopt (a law) <uchwalić =uchwalić ~ASP:ipf #settled|approve
bez-|lud|-ny 0 uninhabited, deserted ~ADJ:ny #without|people
ślicznotka 1 pretty girl <śliczny
dyskrecja 2 discretion
z-|wieść 389 to deceive, mislead <wieść =zwodzić #aside
grzyw|-ka 1 fringe, bangs <grzywa ~DIM:fn
roz-|śmiesz|-ać 54 to make laugh <rozśmieszyć =rozśmieszyć ~ASP:ipf #||keep …ing
przy-|swo|-ić 165 to absorb, master <swój =przyswajać ~VRB:ić #to
za-|dłuż|-yć 14 to put into debt; (się) to get into debt <dług =zadłużać #make||(verb)
Rom|-ka 1 Roma woman <Rom ~SFX:fem
obrywać 54 to tear off; to get hit (informal) =oberwać
anonim 4 anonymous letter
gęs|-i 56 goose, of a goose <gęś
w-|łaz 4 hatch, manhole <włazić ~NOM:zero
kiwać 86 to nod (głową), to beckon; (się) to rock, to sway =kiwnąć
paraliżować 46 to paralyse =sparaliżować
gin 4 gin
u-|pewn|-iać 25 to assure; (się) to make sure <upewnić =upewnić ~ASP:ipf #||keep …ing
od-|rywać 7 to tear off, to tear away; (się) to come off, to break away; to tear oneself away (from: od) <oderwać =oderwać ~ASP:ipf
wy-|do-|stawać 345 to get out; (się) to get out <wydostać =wydostać ~ASP:ipf
gwiazd|-k|-owy 0 Christmas <gwiazdka ~ADJ:owy
wy-|ryć 102 to engrave, carve <ryć #out
łzaw|-ić 679 to water (of eyes) <łza #|(verb)
bilard 360 billiards, pool
o-|próżn|-ić 39 to empty <próżny =opróżniać ~VRB:ić #make|empty|make
po-|zazdrośc|-ić 456 to envy, to be jealous of <zazdrościć =zazdrościć ~ASP:pf
drgnąć 83 to twitch, flinch =drgać
wyjawiać 25 to reveal, disclose =wyjawić
trzy|dni|-owy 0 three-day <dzień ~CMP:number #three|day
konopie 175 hemp, cannabis
u-|syp|-iać 7 to put to sleep; to be falling asleep (once: usnąć) <uśpić =uśpić ~ASP:ipf #make|sleep|keep …ing
biwak 13 camping, camp
plaster|-ek 19 thin slice; small plaster <plaster ~DIM:m #slice, plaster
kuch|-ar|-ka 1 cook (a woman) <kucharz ~SFX:fem
Sudety 75 the Sudetes (mountains in the south-west)
zawijać 38 to wrap up; to roll up (one’s sleeves) =zawinąć
konserwatyzm 4 conservatism
wietrz|-ny 0 windy <wiatr ~ADJ:ny
uprzeć 281 (się) to dig one’s heels in, insist =upierać
o-|świetl|-ać 7 to light, to light up, to illuminate <oświetlić =oświetlić ~ASP:ipf #||keep …ing
prze-|do-|stawać 345 (się) to get through =przedostać #through|as far as|stand
tulić 904 to cuddle =przytulić
cen|-nik 16 price list <cena ~SFX:nik
s-|chłodz|-ić 50 to chill, cool <chłodzić =schładzać #down
wisien|-ka 1 little cherry <wiśnia ~DIM:fn
roz-|rywać 7 to tear apart <rozerwać =rozerwać ~ASP:ipf
za-|kląć 347 to swear; to cast a spell on <kląć =kląć ~ASP:pf
teoret|-yk 17 theorist <teoria #|one who
po-|ręcz 72 handrail, banister <ręka #along|hand
z-|rekonstruować 10 to reconstruct <rekonstruować =rekonstruować ~ASP:pf
woj|-ować 46 to wage war <woj ~VRB:ować
wędkarstwo 15 fishing, angling
świetl|-ik 60 firefly, glow-worm <światło ~DIM:m #light
wiolonczela 80 cello
kangur 142 kangaroo
roz-|śmiesz|-yć 82 to amuse, to make (someone) laugh <śmieszyć =śmieszyć ~ASP:pf
trzask 13 crack, bang
po-|płakać 776 to cry for a while; (się) to burst into tears <płakać
kromka 1 slice (of bread)
osiem|-na-|-st|-y 77 eighteenth <osiemnaście
zbieżny 0 convergent, coinciding
wy-|żyw|-ić 183 to feed, to provide food for <żywić =żywić ~ASP:pf
zbyć 202 to brush off; to sell off =zbywać
ropucha 134 toad
amulet 8 amulet, charm
z-|lecieć 340 to fall down (informal); to fly by (of time, informal); (się) to come flocking <lecieć #down
żyzny 461 fertile
ćwiart|-ka 1 quarter <ćwierć ~DIM:fn
za-|śmiać 280 (się) to laugh, to give a laugh <śmiać =śmiać #starting
pęcz|-ek 19 bunch (of parsley, radishes) <pęk ~DIM:m
zerkać 25 to glance, to peek =zerknąć
ruletka 1 roulette
poza|ziem|-ski 11 extraterrestrial <ziemski ~NPFX:place #beyond|earth|(adjective)
wy-|zwać 130 to challenge; to call names, to insult <zwać =wyzywać #out
z-|głęb|-ić 39 to explore, get to the bottom of <głęboki =zgłębiać ~VRB:ić #down
rżnąć 825 to saw, to cut; (vulgar) to screw
aspiryna 5 aspirin
asystować 46 to assist
mocz|-yć 299 to wet, soak <mokry =zmoczyć ~VRB:ić
pony 773 pony
po-|zywać 38 to sue, to take to court <pozwać =pozwać ~ASP:ipf
fiolet 8 purple, violet
wybredny 6 fussy, picky
po-|drapać 182 to scratch <drapać =drapać ~ASP:pf
katolicz|-ka 1 Catholic (a woman) <katolik ~SFX:fem
rom|-ski 11 Roma, of the Roma <Rom ~ADJ:ski
po-|rąbać 272 to chop up <rąbać =rąbać #to pieces
produkt|-ywny 6 productive <produkt ~INTL:alny
przeskakiwać 278 to jump over; to skip =przeskoczyć
s-|konfrontować 10 to confront, to compare <konfrontować =konfrontować ~ASP:pf
wy-|nagradzać 7 to reward, to compensate, to make up for <wynagrodzić =wynagrodzić ~ASP:ipf
z-|drzemnąć 89 (się) to have a nap <drzemać =drzemać
pijawka 1 leech <pić
dziąsło 258 gum (in the mouth)
przymknąć 90 to half-close; (się) to shut up (slang) =przymykać
login 4 login, username
pilot|-ować 12 to pilot <pilot ~VRB:ować
kloc 178 block of wood, log
za-|troszcz|-yć 82 (się) to care (for: o), to look after <troszczyć =troszczyć ~ASP:pf
kawior 26 caviar
migowy 0 sign (as in sign language)
bransoleta 20 bracelet (large), bangle
Włosz|-ka 1 Italian (woman) <Włoch ~SFX:fem
wypaczyć 14 to warp, distort =wypaczać
obywatel|-ka 1 citizen (a woman) <obywatel ~SFX:fem
zdumi|-ony 45 astonished, amazed <zdumieć ~PART:ny
prze-|sad|-ny 0 exaggerated, excessive <przesada ~ADJ:ny #too much|plant|of …
z-|węż|-enie 3 narrowing <zwęzić ~NOM:vn #make
migotać 691 to flicker, twinkle
za-|burz|-ać 18 to disturb, upset <zaburzyć =zaburzyć ~ASP:ipf #||keep …ing
sanki 125 sledge, sled
roz-|budow|-ywać 68 to extend, to expand, to develop <rozbudować =rozbudować ~ASP:ipf
kaloryfer 51 radiator
za-|awans|-ować 10 to advance, to take further <awansować #done
żaluzja 2 blind (on a window)
za-|ręcz|-ony 45 engaged (to be married) <zaręczyć ~PART:ny #for keeps|hand
przyśpieszać 18 to speed up (also przyspieszać) =przyśpieszyć
pieczeń 120 roast, roast meat <piec
dokład|-ka 1 second helping <dokładać ~NOM:ek
na-|głośn|-ić 39 to publicise; to amplify <głośny =nagłaśniać ~VRB:ić #make
z-|liczyć 14 to count (up) <liczyć #together
u-|waż|-ny 6 attentive, careful <uwaga ~ADJ:ny
na-|głaśn|-iać 7 to publicise; to amplify <nagłośnić =nagłośnić ~ASP:ipf #||keep …ing
z-|łowić 181 to catch (a fish) <łowić =łowić #done
po-|parz|-enie 3 burn, scald <poparzyć ~NOM:vn
z-|obraz|-ować 10 to illustrate, show <obrazować =obrazować #done
od-|cisnąć 179 to leave (a print, a mark); to press out <cisnąć =odciskać #off
za-|ręcz|-yć 14 to vouch; (się) to get engaged <ręczyć =zaręczać #in advance
jamnik 60 dachshund
sztućce 226 cutlery
na-|jem|-ca 43 tenant <nająć ~SFX:agent
drogeria 2 chemist’s (for cosmetics and household goods)
nadziewać 38 to stuff, fill =nadziać
pod-|skak|-iwać 278 to jump up and down <podskoczyć =podskoczyć ~ASP:ipf
wegetar|-iański 11 vegetarian <wegetarianin ~ADJ:ski
zapierać 104 to take (one’s breath) away; to brace =zaprzeć
wy-|pożyczać 38 to borrow, to hire; to lend out <wypożyczyć =wypożyczyć ~ASP:ipf
zaniknąć 979 to fade away, disappear =zanikać
wiosło 258 oar, paddle
tratwa 5 raft
rozjaśniać 18 to brighten, lighten; (się) to brighten up, to clear =rozjaśnić
trzaskać 18 to bang, to slam; to crack =trzasnąć
próchnica 24 tooth decay
klon|-owy 0 maple <klon ~ADJ:owy
z-|mielić 47 to grind, to mince <mielić =mielić ~ASP:pf
ś-|ciemn|-iać 54 to fib, make things up (informal); to darken; (się) to get dark <ściemnić =ściemnić ~ASP:ipf #||keep …ing
Chin|-ka 1 Chinese (woman) <Chińczyk ~SFX:fem
wyrządzać 7 to do, cause (harm, damage) =wyrządzić
przy-|swaj|-ać 38 to absorb, master <przyswoić =przyswoić ~ASP:ipf #||keep …ing
za-|truwać 7 to poison, to contaminate; (się) to get food poisoning, to be poisoned (by: INS) <zatruć =zatruć ~ASP:ipf
redagować 12 to edit =zredagować
włoch|-aty 63 hairy, shaggy <włos ~ADJ:aty
przy-|pal|-ić 47 to burn, singe; (się) to get burnt (of food) <palić =przypalać #a little
rabować 12 to rob, plunder =obrabować
kij|-ek 19 small stick; ski pole <kij ~DIM:m
grz|-anka 1 piece of toast; crouton <grzać ~NOM:ek
po-|skutk|-ować 93 to work, to have an effect <skutkować =skutkować ~ASP:pf
mur|-arz 35 bricklayer <mur ~SFX:arz
Azjat|-ka 1 Asian (woman) <Azjata ~SFX:fem
portki 125 trousers (informal)
u-|polować 10 to hunt down, to catch, to bag <polować =polować ~ASP:pf
akcent|-ować 12 to stress, emphasise <akcent =zaakcentować ~VRB:ować
balustrada 34 railing, banister
obrus 246 tablecloth
konać 18 to be dying (bookish)
nie-|u-|lecz|-alny 0 incurable <uleczyć ~ADJ:neg #not|done|cure|-able
z-|gnieść 475 to crush <gnieść =gnieść #done
ze-|drzeć 995 to tear off; to fleece <drzeć =zdzierać #off
po-|rzecz|-ka 1 currant (red or black) <rzeka #along|river|thing
konduktor 29 ticket inspector, train guard
do-|lecieć 162 to get there (by air); to reach (of a sound, a ball) <lecieć =dolatywać #as far as
obiad|-owy 0 lunch, dinner (as in dinner time) <obiad ~ADJ:owy
czub 64 crest, tuft
po-|smarować 10 to spread, smear <smarować =smarować #all over
piecząt|-ka 1 rubber stamp, stamp <pieczęć ~DIM:fn
pod-|bród|-ek 19 chin <broda ~NPFX:place #under|chin|(noun)
po-|być 443 to be, to stay (for a while) <być #a while
nie-|drogi 221 inexpensive <drogi ~ADJ:neg
syn|-owa 144 daughter-in-law <syn #|(noun)
zanurzać 7 to dip, immerse; (się) to dive, to go under =zanurzyć
scyzoryk 16 penknife
wąchać 25 to smell, sniff =powąchać
ś-|cisnąć 179 to squeeze <cisnąć =ściskać #together
żelaz|-ko 57 iron (for clothes) <żelazo ~DIM:fn
klękać 25 to kneel down =klęknąć
do-|ręcz|-yć 14 to deliver, hand over <ręka =doręczać #to someone||(verb)
od-|lat|-ywać 195 to fly away, to take off <odlecieć =odlecieć ~ASP:ipf
kemping 13 campsite
czterdziest|-ka 1 forty; fortieth birthday <czterdzieści #forty|thing
bryza 5 breeze
na-|kreślić 47 to sketch, to outline <kreślić =kreślić ~ASP:pf
po-|gryźć 448 to bite (all over), to chew up <gryźć =gryźć ~ASP:pf
s-|puchnąć 238 to swell up <puchnąć =puchnąć ~ASP:pf
po-|częstować 65 to offer (food, a drink) to; (się) to help oneself <częstować =częstować #done
po-|zamykać 235 to close (one after another), lock up <zamykać #one by one
nieprzerwany 0 uninterrupted <przerwać
ubiegł|-o-|rocz|-ny 0 last year’s <rok ~CMP:compound #past||year
wabić 159 to lure; (się) to be called (of a dog) =zwabić
telegram 4 telegram
kul|-isty 77 spherical <kula ~ADJ:aty #ball|like a …
sum|-ować 12 to add up <suma =zsumować ~VRB:ować
brudz|-ić 211 to make dirty, soil; (się) to get dirty <brudny =pobrudzić ~VRB:ić
po-|tłuc 343 to smash; (się) to get broken; to get bruised <tłuc =tłuc #done
u-|cich|-nąć 166 to fall silent, die down <cichnąć =cichnąć ~VRB:eć #done|quiet|become
po-|mnożyć 452 to multiply <mnożyć =mnożyć #done
s-|chronić 203 (się) to take shelter, to take refuge <chronić =chronić #done
wy-|tatuować 65 to tattoo; (się) to get a tattoo <tatuować =tatuować ~ASP:pf
za-|adoptować 10 to adopt (a child) <adoptować =adoptować #done
akordeon 4 accordion
kuleć 659 to limp
zwoływać 68 to call together, convene =zwołać
za-|miatać 25 to sweep <zamieść =zamieść ~ASP:ipf
uniform 4 uniform
osuszać 7 to dry; to drain =osuszyć
równ|-o-|czes|-ny 152 simultaneous <czas ~CMP:compound #equal||time
sroka 22 magpie
wychylać 25 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylić
ganek 23 porch
w-|lecieć 162 to fly in <lecieć =wlatywać #in
Mongolia 2 Mongolia
wanilia 2 vanilla
po-|ręcz|-yć 108 to vouch (for: za) <ręczyć =ręczyć #done
absorbować 12 to absorb =zaabsorbować
s-|krzyż|-ować 10 to cross <krzyżować =krzyżować #together
regał 37 shelving unit, bookcase
u-|przedz|-ony 45 prejudiced; warned <uprzedzić ~PART:ny
wy-|ciekać 78 to leak out <wyciec =wyciec ~ASP:ipf
skrzypieć 841 to creak, squeak =zaskrzypieć
za-|wiad|-am|-iać 18 to inform, to notify <zawiadomić =zawiadomić ~ASP:ipf #|||keep …ing
zabłysnąć 970 to flash, start to shine
winylowy 0 vinyl
handl|-owiec 124 salesman; trader <handel ~SFX:agent
Ormianin 151 Armenian (a man)
czar|-ownik 17 wizard, sorcerer <czar ~SFX:nik
niepojęty 63 inconceivable <pojąć
nie-|znoś|-ny 0 unbearable <znosić ~ADJ:alny
po-|żar|-owy 0 fire (as in fire hazard) <pożar ~ADJ:owy
podmuch 73 gust
samot|-nik 17 loner <samotny ~SFX:nik
s-|trawić 41 to digest <trawić =trawić ~ASP:pf
znoś|-ny 6 bearable, tolerable <znosić ~ADJ:alny
cał|-o-|dob|-owy 0 round-the-clock, open day and night <doba ~CMP:compound #whole||day and night
staran|-ny 6 careful, neat <starać ~ADJ:ny
po-|chył|-y 48 sloping, slanting <pochylić #down|bend
z-|głęb|-iać 25 to explore, get to the bottom of <zgłębić =zgłębić ~ASP:ipf #||keep …ing
ważka 1 dragonfly
przedsiębiorczy 21 enterprising
woń 120 scent, fragrance; (strong) smell (bookish)
od-|separować 10 to separate <separować =separować #apart
rozbrajać 86 to disarm; to defuse =rozbroić
wz-|naw|-iać 38 to resume, to renew <wznowić =wznowić ~ASP:ipf #||keep …ing
ulotny 6 fleeting
mdły 48 bland, insipid; sickly
przykuwać 131 to rivet, catch (attention); to chain (to: do) =przykuć
syty 117 full, not hungry any more
nadziać 266 to stuff, to fill (with a filling); (się) to impale oneself (on: na); to run (into: na) =nadziewać
komoda 105 chest of drawers
przy-|lat|-ywać 195 to arrive by air, fly in <latać =przylecieć ~ASP:ipf #arriving
wiert|-arka 1 drill <wiercić ~SFX:tool
częstować 106 to offer (food, a drink) to; (się) to help oneself =poczęstować
rodz|-ony 45 one’s own (brother, mother: by birth) <rodzić ~PART:ny
kruszyć 71 to crumble, to crush; (się) to crumble =pokruszyć
dwudziestka 1 (number) twenty <dwadzieścia
czepek 19 cap (close-fitting, as for swimming), bonnet
noc|-nik 16 chamber pot, potty <noc ~SFX:nik
pagórek 19 hillock <góra
nienaganny 0 faultless, impeccable
skorup|-iak 60 crustacean <skorupa #|thing
śnież|-yca 24 snowstorm, blizzard <śnieg #snow|(noun)
po-|tajem|-ny 0 secret, clandestine <tajemny ~ADJ:ny #(faded)
u-|szyć 102 to sew <szyć =szyć ~ASP:pf
tenis|-ist|-ka 1 tennis player (a woman) <tenisista ~SFX:fem
z-|irytować 65 to irritate; (się) to get annoyed <irytować =irytować ~ASP:pf
rezerw|-ować 87 to book, to reserve <rezerwa =zarezerwować ~VRB:ować
dolegać 27 to ail, to trouble (co ci dolega?: what’s wrong with you?)
pochylać 18 to bend, tilt; (się) to bend down, lean =pochylić
jąkać 18 (się) to stammer
wygasać 78 to expire; to die out =wygasnąć
po-|smak|-ować 81 to taste; to be to one’s liking <smakować =smakować ~ASP:pf
wy-|cen|-ić 351 to value, put a price on <cenić =wyceniać #out
dusz|-ek 110 little ghost, sprite <duch ~DIM:m
Gruzin 53 Georgian (a man) <Gruzja
u-|kąsz|-enie 3 bite, sting <ukąsić ~NOM:vn
sam|-o-|głos|-ka 1 vowel <głos ~CMP:compound #by itself||voice
żyt|-ni 56 rye (chleb żytni: rye bread) <żyto #|(adjective)
ob-|jaśniać 7 to explain, clarify <objaśnić =objaśnić ~ASP:ipf #make|clear
woj 943 warrior (long ago)
zręczny 6 skilful, deft
kafejka 1 café
nie-|wiad|-omy 0 unknown <wiadomy ~ADJ:neg
kosmonauta 100 cosmonaut <kosmos
seler 51 celeriac, celery
siedem|-na-|-st|-y 77 seventeenth <siedemnaście
wieprz|-owy 0 pork (made of) <wieprz ~ADJ:owy
wełni|-any 0 woollen <wełna #|(adjective)
żeglować 46 to sail
los|-ować 225 to draw (lots), pick at random <los =wylosować ~VRB:ować #lot
po-|krzyż|-ować 10 to thwart (plans) <krzyżować =krzyżować #all over
u-|bez-|piecz|-ać 7 to insure; (się) to take out insurance, to insure oneself <ubezpieczyć =ubezpieczyć ~ASP:ipf #|||keep …ing
bankrut 44 bankrupt
przy-|mierz|-yć 14 to try on <mierzyć =przymierzać #to
owoc|-ować 188 to bear fruit <owoc =zaowocować ~VRB:ować
transfuzja 2 transfusion
żąd|-ny 0 hungry for, greedy for (GEN) <żądać ~ADJ:ny
s-|chod|-ek 19 (single) step, stair <schody ~DIM:m
obojczyk 16 collarbone
konsumować 87 to consume =skonsumować
jadowity 117 venomous
szum|-ieć 882 to hum, to rustle <szum #|(verb)
emigrować 153 to emigrate =wyemigrować
ze-|starz|-eć 141 (się) to grow old <starzeć =starzeć #done
warzyć 919 to brew =uwarzyć
baseballowy 0 baseball
borsuk 60 badger
cudzy|słów 375 quotation marks, inverted commas <słowo ~CMP:compound #someone else’s|word
z-|równoważyć 14 to balance, to offset <równoważyć =równoważyć ~ASP:pf
za-|prac|-owany 0 very busy, overworked <zapracować ~PART:ny #too much|work
wy-|łazić 953 to climb out, crawl out (informal) <łazić =wyleźć #out
osiemset 733 eight hundred
pad|-l|-ina 5 carrion <paść #fall dead|that has …|(noun)
o-|kłamać 272 to lie to somebody <kłamać =okłamywać #(faded)
nucić 713 to hum (a tune) =zanucić
rozpaczać 104 to despair, grieve <rozpacz
wy-|sysać 7 to suck out <wyssać =wyssać ~ASP:ipf
z-|ilustrować 10 to illustrate <ilustrować =ilustrować ~ASP:pf
za-|kwitnąć 166 to come into bloom <kwitnąć =zakwitać #starting
zombi 313 zombie
wy-|sil|-ać 91 (się) to make an effort <wysilić =wysilić ~ASP:ipf #||keep …ing
po-|spieszyć 82 (się) to hurry <spieszyć =spieszyć ~ASP:pf
za-|wahać 99 (się) to hesitate <wahać =wahać ~ASP:pf
wy-|po-|czyw|-ać 131 to rest, to relax <wypocząć =wypocząć ~ASP:ipf #to the end|(faded)|rest|(verb)
błąkać 18 (się) to wander, stray
przeziębić 39 (się) to catch a cold =przeziębiać
saldo 283 balance (of an account)
mobilizować 12 to mobilise, to motivate =zmobilizować
ryć 199 to dig, to root; to carve
szofer 29 chauffeur; driver (old-fashioned, today kierowca)
za-|dziw|-ić 41 to astonish, amaze <dziwić =zadziwiać #done
s-|płukać 476 to rinse off, flush; (się) to go broke (informal) <płukać =spłukiwać #off
nieprzewidziany 0 unforeseen <przewidzieć
pąk 16 bud (of a flower)
dziewięt|-na-|-st|-y 77 nineteenth <dziewiętnaście
kieszon|-ka 1 small pocket <kieszeń ~DIM:fn
po-|naw|-iać 38 to renew, to repeat <ponowić =ponowić ~ASP:ipf #||keep …ing
oszczędny 6 thrifty, economical
s-|kontrol|-ować 10 to check, to control <kontrolować =kontrolować ~ASP:pf
o-|puch|-lizna 112 swelling <opuchnąć #all around|swell|(noun)
pajęcz|-yna 5 cobweb, spider’s web <pająk #|(noun)
u-|puścić 79 to drop, let fall <puścić =upuszczać #away
sypnąć 89 to toss in (a handful); to rat on somebody (informal) <sypać =sypać
hoke|-ista 42 hockey player <hokej ~INTL:ista
czop|-ek 19 suppository; little plug <czop ~DIM:m
mętny 6 cloudy, murky
otrząsnąć 276 (się) to shake off, recover (from: z) =otrząsać
od-|czekać 99 to wait for a while <czekać #the full time
bakłażan 147 aubergine, eggplant
alibi 36 alibi
dotować 103 to subsidise
do-|ganiać 91 to catch up with <dogonić =dogonić ~ASP:ipf
hałaś|-liwy 40 noisy <hałas ~ADJ:liwy
za-|żart|-ować 93 to joke, to be kidding <żartować =żartować ~ASP:pf
prosi|-acz|-ek 110 (little) piglet <prosiak ~DIM:m
wy-|trwa|-ły 128 persistent, steadfast <wytrwać ~PART:ly #to the end|last|that has …
astrologia 2 astrology
trywialny 6 trivial
akr 51 acre
haftować 103 to embroider =wyhaftować
wy-|mierz|-ać 7 to measure out; to aim <wymierzyć =wymierzyć ~ASP:ipf #||keep …ing
dopłacać 54 to pay extra =dopłacić
wy-|słuch|-iwać 964 to listen to, to hear out <wysłuchać =wysłuchać ~ASP:ipf
sznur|-ówka 1 shoelace <sznurować
s-|koszt|-ować 81 to taste, to try (food) <kosztować #done
odraza 5 disgust, revulsion
za-|płonąć 196 to burst into flames; to light up <płonąć #starting
wieńcz|-yć 254 to crown, to top off <wieniec =uwieńczyć #|(verb)
s-|treśc|-ić 79 to summarise; (się) to be brief, to keep it short <treść =streszczać #down||(verb)
słój 844 large jar; ring (in wood)
wietrz|-yć 480 to air (a room) <wiatr =przewietrzyć #|(verb)
smar 26 grease, lubricant
chroniczny 0 chronic
od-|dzwon|-ić 203 to call back <dzwonić =oddzwaniać #back|ring|(verb)
szczyc|-ić 875 (się) to pride oneself on, to boast <szczyt #|(verb)
delektować 106 (się) to savour, to relish
wy-|pijać 25 to drink up <pić =wypić #to the end
uwierać 27 to pinch (of shoes), to chafe
Ukrain|-ka 1 Ukrainian (woman) <Ukrainiec ~SFX:fem
do-|płacić 370 to pay extra <płacić =dopłacać #extra
po-|machać 119 to wave (for a moment) <machać #for a while
sześćset 307 six hundred
chrzc|-iny 84 christening party <chrzcić #|(noun)
wy-|kole|-ić 952 to derail (a train); (się) to go off the rails <kolej =wykolejać #out|track|(verb)
Giewont 8 Giewont (a mountain above Zakopane)
migrować 46 to migrate
kimono 15 kimono
potykać 25 (się) to stumble, to trip (over: o) <potknąć =potknąć
momenc|-ik 13 (just a) moment <moment ~DIM:m
hostel 55 hostel
po-|głaskać 767 to stroke, pat <głaskać =głaskać #a little
tapicerka 1 upholstery
po-|smak 13 aftertaste <smak #after|taste
drobnostka 1 trifle, little thing <drobny
minut|-ka 1 a minute, a moment <minuta ~DIM:fn
jedyn|-ak 17 only child (a boy) <jedyny #only|one who
szop 66 raccoon
Brytyj|-ka 1 Briton (woman) <Brytyjczyk ~SFX:fem
zbro|-ić 991 to arm <zbroja =uzbroić #arms, gear|(verb)
prze-|trzeć 156 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) <trzeć =przecierać #through
są-|siedz|-ki 11 neighbourly <sąsiad ~ADJ:ski
usprawniać 18 to improve, to make more efficient <usprawnić =usprawnić
po-|wiewać 104 to flutter; to blow gently <wiać #a little
śmigło 334 propeller
po-|ryw 4 gust; impulse <porywać ~NOM:zero
wdow|-iec 124 widower <wdowa #|man
hipopotam 66 hippopotamus
mrow|-isko 61 anthill <mrówka ~SFX:isko
piec|-yk 16 small stove, heater <piec² ~DIM:m #stove|little
łotew|-ski 11 Latvian <Łotwa ~ADJ:ski
zapaśnik 17 wrestler
wz-|lot 8 rise (wzloty i upadki: ups and downs) <wzlecieć ~NOM:zero
podł|-ość 9 meanness, a vile act <podły ~SFX:osc
herba|t|-nik 174 plain biscuit (eaten with tea) <herbata ~SFX:nik
wy-|eksponować 10 to display, to emphasise <eksponować =eksponować ~ASP:pf
u-|święc|-ić 70 to sanctify <święty =uświęcać ~VRB:ić #make
przy-|stosow|-ywać 68 to adapt, to adjust (to: do); (się) to adapt, to get used (to: do) <przystosować =przystosować ~ASP:ipf #to|fit
roz-|top|-ić 41 to melt; (się) to melt away <topić =roztapiać #apart|melt|(verb)
staczać 25 to fight (a battle); (się) to roll down, go downhill =stoczyć
wy-|krzyk|-nik 16 exclamation mark; interjection <wykrzyknąć ~SFX:nik
u-|gas|-ić 98 to put out (a fire); to quench <gasić =gasić #done
mikrofalowy 0 microwave
od-|pad|-ek 19 scrap, piece of waste <odpaść ~NOM:ek
spostrzec 856 to notice, spot; (się) to realise, to catch on =spostrzegać
żurawina 5 cranberry
bez-|alkohol|-owy 0 alcohol-free <alkohol ~ADJ:owy
głup|-stwo 15 silly thing, nonsense, trifle <głupi ~SFX:stwo
zgaga 49 heartburn
sztabka 1 bar (of gold)
usnąć 239 to fall asleep =usypiać
grzywa 5 mane
lni|-any 0 linen (cloth); flax (seed, oil) <len #|-th
ziścić 1006 (się) to come true (bookish)
żywopłot 8 hedge
po-|drzeć 156 to tear up <drzeć =drzeć ~ASP:pf
prze-|świetl|-enie 3 X-ray <prześwietlić ~NOM:vn
kropl|-ówka 1 drip (in hospital) <kropla ~SFX:owka #drop|thing
nie-|słuszny 0 wrong, unjustified <słuszny ~ADJ:neg
słoweń|-ski 11 Slovenian <Słowenia ~ADJ:ski
za-|czerwien|-ić 96 to redden; (się) to blush <czerwienić =czerwienić #done
Hiszpan|-ka 1 Spaniard (woman) <Hiszpan ~SFX:fem
zjeżdż|-alnia 31 slide (on a playground) <zjeżdżać ~SFX:place
o-|susz|-yć 14 to dry; to drain <suszyć =osuszać #all over
nie-|u-|wag|-a 49 inattention <uwaga ~ADJ:neg
definitywny 0 definitive
wyposażać 38 to equip, to fit out (with: w) <wyposażyć =wyposażyć
z-|wodz|-ić 1019 to deceive, lead on <wodzić =zwieść #aside
z-|wabić 41 to lure <wabić =wabić #done
mruczeć 135 to purr; to mutter
jogging 13 jogging
wod|-o-|rost 88 seaweed <woda ~CMP:compound #water||grow
schab 4 pork loin
foto|radar 26 speed camera <radar ~CMP:compound #photo|radar
kram 4 market stall; trouble, bother (informal)
po-|wędrować 93 to wander, to hike <wędrować =wędrować ~ASP:pf
od-|kurz|-ać 25 to vacuum, to dust <odkurzyć =odkurzyć ~ASP:ipf #||keep …ing
wychylić 47 to stick out (one’s head); to drain (a glass); (się) to lean out =wychylać
westchnąć 83 to sigh =wzdychać
brat|-anica 24 niece (a brother’s daughter) <brat #|daughter of
wyginać 18 to bend (out of shape); (się) to bend, to get bent =wygiąć
pod-|pier|-ać 18 to prop up, to support; (się) to lean (on a stick) <podeprzeć =podeprzeć ~ASP:ipf #under|push|keep …ing
hałas|-ować 46 to make noise, be noisy <hałas ~VRB:ować
równoważyć 71 to balance, to offset =zrównoważyć
prze-|cen|-iać 38 to mark down; to overestimate <przecenić =przecenić ~ASP:ipf #||keep …ing
drap|-acz 59 scraper; (drapacz chmur) skyscraper <drapać ~SFX:tool
promieni|-ować 46 to radiate <promień ~VRB:ować
oślepiać 18 to blind, dazzle =oślepić
nieugięty 63 unyielding <ugiąć
ramiącz|-ko 57 strap (of a dress) <ramię ~DIM:fn
skos 4 slant; (na skos) diagonally
za-|nie-|czyszcz|-ać 7 to pollute, to contaminate <zanieczyścić =zanieczyścić ~ASP:ipf #|||keep …ing
czereśnia 31 sweet cherry
s-|pleść 475 to interlace, to weave together <pleść =splatać #together
kożuch 170 sheepskin coat; skin (on milk)
przy-|tom|-ny 6 conscious, alert ~ADJ:ny #at|that
pod-|szyć 102 to line (a garment); (się) to pass oneself off as (somebody: pod) <szyć =podszywać #under
pieścić 749 to caress, to fondle =popieścić
prze-|cen|-ić 96 to mark down; to overestimate <cenić =przeceniać #over again; too much
upoważniać 131 to authorise =upoważnić
zatykać 18 to block, plug =zatkać
kozi|-o-|roż|-ec 385 ibex; Capricorn <kozioł ~CMP:compound #goat||horn
niderlandzki 11 Dutch
stóg 204 haystack
dawk|-ować 103 to dose <dawka ~VRB:ować #dose
szczypać 411 to pinch; to sting =uszczypnąć
kredens 4 sideboard, dresser
wędk|-ować 111 to fish (with a rod) <wędka ~VRB:ować
o-|słab|-nąć 332 to weaken, grow weak <słabnąć =słabnąć ~VRB:eć #done|weak|become
słomi|-any 0 straw <słoma #|(adjective)
od-|wilż 72 thaw <wilgoć #(faded)
wlec 939 to drag; (się) to drag on; to drag oneself along
po-|parz|-yć 14 to burn, scald <parzyć =parzyć #done
grzmot 8 clap of thunder <grzmieć
roz-|pak|-ować 10 to unpack, unwrap; (się) to unpack (one’s things) <pakować =rozpakowywać #un-
za-|mraż|-ać 7 to freeze (something) <zamrozić =zamrozić ~ASP:ipf #||keep …ing
tchórz|-yć 265 to be a coward, chicken out <tchórz =stchórzyć #|(verb)
gośc|-ina 5 hospitality, staying as a guest <gość #|(noun)
pesymist|-yczny 0 pessimistic <pesymista ~INTL:yczny
ob-|rabować 10 to rob <rabować =rabować #all over
od-|ludzi|-e 67 the middle of nowhere #away|people
wy-|kombinować 93 to figure out, come up with (informal) <kombinować =kombinować #out
nie-|cierp|-liwy 0 impatient <cierpliwy ~ADJ:neg
strumyk 16 brook, little stream <strumień
wegetari|-anka 1 vegetarian (a woman) <wegetarianin ~SFX:fem
ostatek 19 remnant, the last of
po-|spać 780 to sleep for a bit <spać #a while
ożywiać 7 to bring to life, liven up =ożywić
nie-|wątp|-liwy 0 undoubted <wątpliwy ~ADJ:neg
z-|niżać 25 to lower; (się) to come lower; to stoop (to: do) <zniżyć =zniżyć ~ASP:ipf #down|low
mal|-ar|-ka 1 painter (a woman) <malarz ~SFX:fem
pieg 16 freckle
mdl|-eć 399 to faint, to feel faint <mdły =zemdleć ~VRB:eć #faint, weak
z-|węż|-ać 7 to make narrower; (się) to get narrower <zwęzić =zwęzić ~ASP:ipf #make|narrow|keep …ing
o-|krąż|-ać 18 to circle, go round <okrążyć =okrążyć ~ASP:ipf #||keep …ing
karmel|-owy 0 caramel <karmel ~ADJ:owy
wiktoriański 11 Victorian
rzodkiew|-ka 1 radish <rzodkiew ~DIM:fn
wy-|stygnąć 166 to cool down, go cold <stygnąć =stygnąć ~ASP:pf
przeginać 27 to go too far (informal); to bend =przegiąć
rumieniec 197 blush
koniczyna 5 clover
grzmieć 609 to thunder =zagrzmieć
prze-|dzier|-ać 18 to tear; (się) to fight one’s way through <przedrzeć =przedrzeć ~ASP:ipf #through|tear|keep …ing
zwięzły 1018 concise
delegować 87 to delegate =oddelegować
Afryk|-anin 209 African (a man) <Afryka ~SFX:inhab
drzazga 49 splinter
firanka 1 net curtain
kapsel 177 bottle cap
monotonny 6 monotonous
bluszcz 85 ivy
ob-|darz|-ać 38 to bestow (on somebody), endow <obdarzyć =obdarzyć ~ASP:ipf #||keep …ing
ulg|-owy 0 reduced-fare, discounted <ulga ~ADJ:owy #discount
gaś|-nica 24 fire extinguisher <gasić #put out|thing for
modernizować 696 to modernise =zmodernizować
żyto 133 rye
migdał|-owy 0 almond <migdał ~ADJ:owy
ze-|żreć 1001 to scoff, to gobble up <żreć =żreć ~ASP:pf
turban 4 turban
yerba 5 yerba (mate tea)
jędza 24 hag, shrew
realista 42 realist
homar 142 lobster
ze-|skan|-ować 10 to scan <skanować =skanować #done
zapełniać 38 to fill up =zapełnić
przy-|puścić 79 to suppose; to launch (an attack) <puścić =przypuszczać #to
harfa 5 harp
puchnąć 809 to swell =spuchnąć
korona|wirus 66 coronavirus <wirus #crown|virus
roz-|pędzać 38 to disperse (a crowd); (się) to pick up speed <rozpędzić =rozpędzić ~ASP:ipf
igrać 25 to toy (with), to trifle <grać
skreślać 25 to cross out =skreślić
cebul|-owy 0 onion <cebula ~ADJ:owy
obrzydzać 27 to put (someone) off <obrzydzić =obrzydzić
nie-|podobny 0 unlike, not similar <podobny ~ADJ:neg
za-|smak|-ować 93 to taste good to (somebody); to get a taste of <smakować #start
prze-|budzić 50 to wake; (się) to wake up <budzić =przebudzać #done
chleb|-ek 19 (little) loaf, bread <chleb ~DIM:m
przebaczać 18 to forgive <przebaczyć =przebaczyć
ostryga 49 oyster
s-|prywat|-yzować 10 to privatise <prywatyzować =prywatyzować ~ASP:pf
spowiadać 25 to hear confession; (się) to confess =wyspowiadać
niezdarny 0 clumsy
przy-|śn|-ić 241 (się) to appear in a dream <śnić =śnić ~ASP:pf #|dream|(verb)
wątrób|-ka 1 liver (as food) <wątroba ~DIM:fn
przeliczać 38 to count (over); to convert (money) =przeliczyć
kowadło 113 anvil
gnać 228 to race, rush; to drive (cattle)
z-|dusić 98 to stifle, suppress <dusić #done
kiwnąć 83 to nod (once), to beckon <kiwać =kiwać
rumien|-ić 819 (się) to blush <rumiany =zarumienić ~VRB:ić
s-|komplet|-ować 10 to put together, to complete (a set) <kompletować =kompletować ~ASP:pf
włóczyć 121 (się) to roam, wander
prze-|chadz|-ać 18 (się) to stroll <chodzić ~ASP:ipf #through||keep …ing
adaptować 12 to adapt, to convert
twaróg 204 curd cheese, white cheese
śpiew|-acz|-ka 1 singer (a woman) <śpiewak ~SFX:fem
za-|gotow|-ać 10 to bring to the boil; (się) to come to the boil <gotować =zagotowywać #starting
nieoceniony 45 invaluable <ocenić
śliwa 5 plum tree
pięć|-dziesiąt|-ka 1 (number) fifty; fiftieth birthday <pięćdziesiąt #||thing
estoń|-ski 11 Estonian <Estonia ~ADJ:ski
roze-|śmiać 266 (się) to burst out laughing <śmiać #starting
za-|chmurz|-enie 3 cloud, cloudiness (in a forecast) <zachmurzyć ~NOM:vn
wy-|drążyć 14 to hollow out <drążyć =drążyć #out
przy-|służ|-yć 82 (się) to do (someone) a service <służyć #to
od-|delegować 10 to delegate, to second <delegować =delegować ~ASP:pf
sprzątnąć 90 to tidy up, clear away; to snatch away (informal)
z-|dech|-ły 48 dead (of an animal) <zdechnąć ~PART:ly #done|breath|that has …
koszerny 0 kosher
za-|smuc|-ić 279 to sadden; (się) to become sad <smucić =smucić #done
od-|wzajemn|-ić 39 to return, reciprocate <wzajemny =odwzajemniać ~VRB:ić #back
prze-|zyw|-ać 123 to call names <przezwać =przezwać ~ASP:ipf #over again|call|keep …ing
slalom 4 slalom
u-|czesać 485 to comb; (się) to comb one’s hair <czesać =czesać #done|comb
nie-|uf|-ny 0 distrustful <ufny ~ADJ:neg
wy-|kładz|-ina 5 fitted carpet, floor covering <wykładać #all over|lay|thing
sonet 8 sonnet
pysk|-ować 111 to talk back, to be cheeky (informal) <pysk ~VRB:ować
o-|panow|-ywać 173 to bring under control; to master (a skill) <opanować =opanować ~ASP:ipf #all over|master
tenor 29 tenor (singer)
sezam 4 sesame
przygnębiony 45 depressed, downcast
segregować 103 to sort (rubbish, papers) =posegregować
stygnąć 317 to cool down, go cold =wystygnąć
dłuto 133 chisel
wod|-o-|odporn|-y 0 waterproof <odporny ~CMP:compound #water||resistant
dystrybuować 225 to distribute
błonnik 16 (dietary) fibre
spół|głos|-ka 1 consonant <głos ~NPFX:degree #together|voice|thing
s-|kurczyć 14 to shrink something; (się) to shrink <kurczyć =kurczyć #done
surfing 13 surfing
rozszczepić 41 to split =rozszczepiać
rozbieżny 0 divergent
sień 120 hallway (in an old house)
dom|-o-|fon 4 entryphone, intercom <dom ~CMP:compound #||sound
margaryna 5 margarine
po-|śpieszyć 82 to hurry, to make haste; (się) to hurry up <śpieszyć =śpieszyć #done
przewyższyć 460 to exceed, surpass =przewyższać
wagary 75 truancy (iść na wagary: to play truant)
my|-dl|-ić 700 to soap, to lather <mydło =namydlić #||(verb)
ręcz|-yć 265 to vouch (for: za) <ręka =poręczyć #|(verb)
zgraja 321 gang, pack
zwierzać 25 (się) to confide (in: DAT) <zwierzyć =zwierzyć
czop 551 plug, bung
kłębek 19 ball (of wool)
prac|-owit|-ość 9 diligence <pracowity ~SFX:osc
rozważny 6 thoughtful, prudent <rozwaga
plot|-k|-ować 288 to gossip <plotka ~VRB:ować
kląć 638 to swear, to curse =zakląć
kanar|-ek 110 canary #Canary Islands|(noun)
za-|sięgnąć 83 to seek (advice) <sięgnąć =zasięgać #(faded)
pszen|-ny 0 wheat <pszenica ~ADJ:ny
o-|krąż|-yć 14 to circle, go round <krążyć =okrążać #around
podwinąć 139 to roll up, tuck up =podwijać
daremny 0 futile, vain
dżdżownica 24 earthworm
wy-|cel|-ować 10 to take aim <celować =celować #out
zamilknąć 166 to fall silent
przeźroczysty 107 transparent, see-through (another spelling of przezroczysty)
warzywn|-iak 16 greengrocer’s; vegetable garden (informal) <warzywo #|thing
aligator 142 alligator
rościć 815 to claim, to lay claim (to: do)
u-|nie-|zależn|-ić 39 to make independent; (się) to become independent (of: od) <niezależny =uniezależniać ~VRB:ić #make|not|dependent|make
kopyt|-ko 57 little hoof; (kopytka) potato dumplings <kopyto ~DIM:fn
wy-|sil|-ić 963 (się) to make an effort <siła =wysilać #to the end||(verb)
esperanto 36 Esperanto
opróżniać 38 to empty =opróżnić
nieobliczalny 0 unpredictable, capable of anything <obliczyć
wyburzać 123 to demolish, pull down =wyburzyć
przy-|trafiać 27 (się) to happen (to somebody) <przytrafić =przytrafić ~ASP:ipf
korespondować 46 to correspond
z-|redagować 10 to edit <redagować =redagować ~ASP:pf
palnąć 89 to blurt out; to bang, to hit (informal)
u-|mebl|-ować 10 to furnish <meblować =meblować #done
prze-|sądz|-ać 131 to settle, to decide (the outcome); to prejudge <przesądzić =przesądzić ~ASP:ipf #||keep …ing
sprzeczka 1 quarrel, tiff
wściekać 54 (się) to get furious <wściec =wściec
prze-|chow|-alnia 31 left-luggage office <przechować ~SFX:place #through|keep
trolejbus 4 trolleybus
przy-|mroz|-ek 23 ground frost <mróz #a little|frost|thing
chustka 1 headscarf, kerchief
w-|top|-ić 41 to melt into; (się) to blend in <topić =wtapiać #in|melt|(verb)
ob-|win|-ić 96 to blame, to accuse (of: o) <wina =obwiniać #(faded)||(verb)
rozmaryn 4 rosemary
portier 29 porter, doorman
na-|ślad|-owa|-nie 325 imitation <naśladować ~NOM:vn
kieszon|-k|-owy 0 pocket (as in pocket dictionary) <kieszonka ~ADJ:owy
drwina 5 mockery
złodziej|-ka 1 thief (a woman) <złodziej ~SFX:fem
nie-|czu|-ły 48 insensitive, unfeeling <czuły ~ADJ:neg
za-|wstydz|-ać 18 to put to shame, to embarrass <zawstydzić =zawstydzić ~ASP:ipf #||keep …ing
sprośny 6 bawdy, smutty
kul|-o-|odporn|-y 0 bulletproof <odporny ~CMP:compound #bullet||resistant
kręp|-ujący 21 embarrassing, awkward <krępować ~PART:acy
wy-|marsz 62 setting off (on a march) <marsz #out
wiąz 4 elm
za-|dłuż|-ać 25 to put into debt; (się) to get into debt <zadłużyć =zadłużyć ~ASP:ipf #||keep …ing
zakopywać 140 to bury =zakopać
konserwować 12 to preserve, to maintain =zakonserwować
po-|pływ|-ać 119 to swim for a while <pływać #a while
u-|kłuć 155 to prick, to sting; (się) to prick oneself <kłuć =kłuć ~ASP:pf
dociekać 54 to try to find out, to inquire into (bookish) =dociec
nie-|rób 708 lazybones, layabout (informal) <robić #not|work
pod-|wieczor|-ek 338 afternoon tea, a snack before evening <wieczór #towards|evening|thing
skrupulatny 6 meticulous
praw|-o-|ręcz|-ny 0 right-handed <ręka ~CMP:compound #right||hand
roz-|kwitnąć 166 to blossom, flourish <kwitnąć =rozkwitać #starting
przy-|należ|-ny 0 belonging, due <przynależeć ~ADJ:ny
pesymista 42 pessimist
oplatać 131 to wind round =opleść
reszka 1 tails (orzeł czy reszka: heads or tails)
marz|-nąć 426 to be freezing cold, to freeze =zmarznąć #frost|(verb)
czołgać 18 (się) to crawl
w-|kraść 445 (się) to creep in <kraść =wkradać #in
rog|-al|-ik 174 croissant, crescent roll <rogal ~DIM:m #horn|thing
z-|marz|-nąć 1010 to get cold, to freeze <marznąć =marznąć #done
nadęty 63 puffed-up, pompous
prze-|wietrz|-yć 108 to air (a room) <wietrzyć =wietrzyć #through
soczewica 24 lentils
nierozłączny 0 inseparable
nie-|żywy 0 dead, lifeless <żywy #|alive
zderzać 18 (się) to collide, to crash (with: z) <zderzyć =zderzyć
klas|-ówka 1 class test (at school) <klasa ~SFX:owka #class
prze-|noc|-ować 81 to stay the night; to put up for the night <nocować =nocować #through|night
szwagier|-ka 1 sister-in-law <szwagier ~SFX:fem
impuls|-ywny 0 impulsive <impuls ~INTL:alny
sytuować 12 to situate, to locate =usytuować
pochopny 6 hasty, rash
od-|wzajemn|-iać 91 to return, reciprocate <odwzajemnić =odwzajemnić ~ASP:ipf #||keep …ing
tunika 22 tunic
s-|prost|-ować 10 to correct, put right <prosty ~VRB:ować #done|straight
plątać 751 to tangle; (się) to get tangled =zaplątać
lokalizować 12 to locate, to pinpoint =zlokalizować
wydarzać 27 (się) to happen, to occur <wydarzyć =wydarzyć
poważać 123 to respect, to hold in esteem (bookish)
pod-|wieźć 763 to give a lift <wieźć =podwozić #up to
ślizgać 18 (się) to slide, slither; to skate
piać 745 to crow =zapiać
łaskotać 674 to tickle =połaskotać
za-|tankować 10 to fill up with petrol <tankować =tankować ~ASP:pf
u-|święc|-ać 78 to sanctify (cel uświęca środki: the end justifies the means) <uświęcić =uświęcić ~ASP:ipf #||keep …ing
hiacynt 614 hyacinth
po-|wąchać 99 to smell, take a sniff <wąchać =wąchać #a little
uciszać 25 to silence, quieten =uciszyć
za-|plątać 444 to tangle; (się) to get tangled <plątać =plątać ~ASP:pf
u-|ś-|cisnąć 276 to squeeze, hug; to shake (somebody’s hand) <ścisnąć #(faded)
odchylać 7 to tilt back; (się) to deviate <odchylić =odchylić
na-|dep|-nąć 83 to tread (on: na) <deptać ~VRB:once #onto|tread|once
nie-|z-|równ|-any 0 incomparable, unmatched ~ADJ:neg #not|done|equal
roz-|trzaskać 33 to smash to pieces <trzaskać #apart
roz-|ład|-unek 23 unloading <rozładować #un-|load|(noun)
wilcz|-yca 24 she-wolf <wilk ~SFX:fem
kaleka 22 cripple (offensive), disabled person
koliber 414 hummingbird
za-|gęszcz|-ać 236 to thicken <zagęścić =zagęścić ~ASP:ipf #||keep …ing
ziarn|-ko 57 grain, small seed <ziarno ~DIM:fn
z-|bliż|-eni|-owy 0 contactless (of a card) <zbliżenie ~ADJ:owy #make|close|…-ing
zez 147 squint (of the eyes)
za-|goić 165 (się) to heal <goić =goić #over
zdzierać 25 to tear off; to fleece =zedrzeć
prosi|-ak 60 piglet <prosię #|thing
wy-|brnąć 83 to get out (of a mess: z) <brnąć #out
satysfakcjon|-ować 157 to satisfy <satysfakcja =usatysfakcjonować ~VRB:ować
do-|chować 33 to keep (a secret, one’s word); (się) to survive <chować #to the end|keep
za-|szok|-ować 65 to shock <szokować =szokować ~ASP:pf
po-|płacać 27 to pay, be worth it (bookish) <płacić #(faded)
penicylina 5 penicillin
po-|rysować 65 to scratch (a surface); to draw for a while <rysować #all over
s-|towarzysz|-yć 14 (się) to form an association <towarzysz #together||(verb)
zadrzeć 468 to pull up; to fall foul (of: z) =zadzierać
pod-|po-|rządkow|-ywać 173 to subordinate; (się) to submit, to comply <podporządkować =podporządkować ~ASP:ipf #under|along|row
pęk 13 bundle, bunch
chrzcić 527 to baptise <chrzest =ochrzcić
nie-|dokładny 0 inaccurate, imprecise <dokładny ~ADJ:neg
Galia 2 Gaul
z-|budzić 50 to wake (somebody); (się) to wake up <budzić =budzić #done
dziewięćset 307 nine hundred
plot|-k|-ar|-a 28 gossip (a woman; informal) <plotka #weave|thing|one who
ostrz|-yć 735 to sharpen <ostry =naostrzyć ~VRB:ić
szczenię 127 pup, puppy
po-|wiać 280 to blow (of the wind) <wiać =wiać ~ASP:pf
za-|spać 984 to oversleep <spać #too long
odprężać 78 (się) to relax, unwind =odprężyć
szczędzić 874 to spare, stint
flaming 60 flamingo
ciemn|-o-|brązowy 0 dark brown <brązowy ~CMP:compound #dark||brown
s-|charakter|-yzować 10 to characterise; (się) to be characterised by <charakteryzować =charakteryzować ~ASP:pf
wy-|strzel|-iwać 966 to fire, to shoot; to launch <wystrzelić =wystrzelić ~ASP:ipf
pod-|liz|-ywać 219 (się) to suck up (to: DAT) <podlizać =podlizać ~ASP:ipf
s-|kos|-ić 98 to mow <kosić =kosić #done
marszczyć 71 to wrinkle, crease =zmarszczyć
u-|doskonal|-ać 38 to perfect, to improve <udoskonalić =udoskonalić ~ASP:ipf #||keep …ing
za-|świecić 285 to switch on (a light); to light up; (się) to light up, to come on <świecić =zaświecać #starting
s-|tycz|-ny 0 tangent, touching at one point <stykać ~ADJ:ny #together|touch|of …
z-|gol|-ić 1004 to shave off <golić #off
pieni|-ek 747 stump <pień ~DIM:m
zamieć 333 snowstorm
z-|bywać 236 to brush off; to sell off <zbyć =zbyć ~ASP:ipf #off|be
popielniczka 1 ashtray <popiół
uf|-ny 6 trusting <ufać ~ADJ:ny
za-|akcent|-ować 10 to stress, emphasise <akcentować =akcentować #done
prze-|czuwać 91 to sense, have a hunch <przeczuć =przeczuć ~ASP:ipf
uginać 18 to bend; (się) to sag, give way =ugiąć
do-|finans|-ować 10 to subsidise <finansować #extra
klimatyzator 51 air conditioner <klimat
za-|serwować 65 to serve (food, a ball) <serwować =serwować #done
rozum|-ować 106 to reason <rozum ~VRB:ować
punktualny 6 punctual
wy-|wiesz|-ać 38 to hang out, put up (a notice) <wywiesić =wywiesić ~ASP:ipf #out|hang|keep …ing
z-|nie-|czul|-ać 78 to anaesthetise, numb <znieczulić =znieczulić ~ASP:ipf #|||keep …ing
wy-|spowiadać 99 to hear confession; (się) to confess <spowiadać =spowiadać ~ASP:pf
po-|skarż|-yć 82 (się) to complain <skarżyć =skarżyć #done
puzon 4 trombone
chichotać 525 to giggle =zachichotać
prze-|chadz|-ka 1 stroll <przechadzać ~NOM:ek #through|go|thing
prze-|pędzić 50 to chase away, to drive off <pędzić =przepędzać #over
prze-|studiować 81 to study closely <studiować =studiować #through
s-|panik|-ować 65 to panic <panikować =panikować #done
galareta 20 aspic, jelly
po-|gardzać 38 to scorn <pogardzić =pogardzić ~ASP:ipf
trud|-n|-ić 900 (się) to do for a living <trudny ~VRB:ić
targ|-ować 106 (się) to haggle, to bargain <targ ~VRB:ować
za-|tęsknić 241 to start to miss (someone) <tęsknić =tęsknić #starting
za-|trząść 986 to shake <trząść =trząść ~ASP:pf
punktualn|-ość 9 punctuality <punktualny ~SFX:osc
od-|wrot|-n|-ość 9 reverse, opposite <odwrotny ~SFX:osc
ćwierkać 78 to chirp
za-|komunikować 10 to announce, to communicate <komunikować =komunikować ~ASP:pf
niedopatrzenie 3 oversight
roz-|ładow|-ywać 467 to unload; to run down (a battery); (się) to run down, go flat <rozładować =rozładować ~ASP:ipf
po-|trząsać 38 to shake (głową: one’s head) <potrząsnąć =potrząsnąć ~ASP:ipf
od-|ręcz|-ny 0 handwritten, freehand <ręka ~ADJ:ny #from|hand
gryz 66 bite (of food; informal) <gryźć
poślizgnąć 83 (się) to slip
bez-|błęd|-ny 0 faultless <błąd ~ADJ:ny
jabłon|-ka 1 (little) apple tree <jabłoń ~DIM:fn
w-|pędz|-ić 267 to drive somebody (into debt, despair: w) <pędzić =wpędzać #into|drive|(verb)
fantazjować 106 to fantasise
wieko 61 lid (of a box or coffin)
nie-|trzeźwy 0 drunk, not sober <trzeźwy ~ADJ:neg
tenis|-ówka 1 plimsoll, gym shoe <tenis
wścibski 11 nosy
kalecz|-yć 403 to cut, to hurt; to mangle (a language) <kaleka =skaleczyć #|(verb)
spostrzegać 38 to notice, spot <spostrzec =spostrzec
tytuł|-ować 87 to title, to give a title to <tytuł =zatytułować ~VRB:ować
nie-|szczery 164 insincere <szczery ~ADJ:neg
wy-|kop|-ywać 140 to dig up, to dig out <wykopać =wykopać ~ASP:ipf
aksamit 8 velvet
przy-|chylić 342 to tilt towards; (się) to agree, to grant (a request) <chylić #towards
błahostka 1 trifle, trivial matter
zarozumiały 128 conceited
cielę 127 calf
warcaby 75 draughts, checkers
bez-|chmur|-ny 0 cloudless <chmura ~ADJ:ny
pościć 782 to fast <post
za-|strzegać 91 to reserve, to stipulate; to block (a card) <zastrzec =zastrzec ~ASP:ipf
winieta 20 motorway toll sticker
wy-|przedawać 960 to sell out, to sell off <wyprzedać =wyprzedać ~ASP:ipf
buchać 104 to burst out, to billow (of flames, smoke) =buchnąć
wy-|regul|-ować 10 to adjust <regulować =regulować #to the end
grejpfrut 603 grapefruit
dźgnąć 90 to stab, jab =dźgać
z-|sum|-ować 10 to add up <sumować =sumować ~ASP:pf
rąbać 368 to chop (wood) =porąbać
u-|bó|-stwi|-ać 27 to adore, to worship <bóstwo #|||(verb)
po-|gardzić 205 to scorn <gardzić =pogardzać #done
mięs|-o-|żer|-ny 0 carnivorous <mięso ~CMP:compound #meat||devour
wy-|cen|-iać 228 to value, put a price on <wycenić =wycenić ~ASP:ipf #||keep …ing
wy-|trenować 10 to train, to practise; to coach <trenować =trenować ~ASP:pf
umiejęt|-ny 6 skilful <umieć ~ADJ:ny
relatywny 0 relative (not absolute)
magister|-ka 1 master’s degree; master’s thesis (informal) <magister #|thing
przemknąć 89 to flash by, slip past
o-|pustosz|-eć 141 to empty, become deserted <pustoszeć =pustoszeć #done
po-|now|-ić 181 to renew, to repeat <nowy =ponawiać ~VRB:ić #make
kłam|-czuch|-a 134 liar, fibber (a woman) <kłamczuch #lie|one who|female
wy-|zysk|-iwać 109 to exploit <wyzyskać =wyzyskać ~ASP:ipf
na-|trafiać 91 to come across, to encounter (na) <natrafić =natrafić ~ASP:ipf
sadzawka 1 small pond
nie-|mądry 164 unwise, silly <mądry ~ADJ:neg
rezydować 46 to reside
od-|cin|-k|-owy 0 in sections, by section <odcinek ~ADJ:owy
liceal|-ist|-ka 1 secondary-school pupil (a girl) <licealista ~SFX:fem #secondary school||female
przy-|ciskać 38 to press (down, against) <przycisnąć =przycisnąć ~ASP:ipf
zawzięty 117 fierce, dogged
po-|lizać 451 to lick <lizać =lizać #a little
niewiniątko 57 (little) innocent <niewinny
kareta 20 carriage, coach
włos|-ie 67 bristles, horsehair <włos #a hair|(collective)
do-|sięgać 27 to reach <sięgać =dosięgnąć #as far as
Holender|-ka 1 Dutchwoman <Holender ~SFX:fem
roz-|mnożyć 452 (się) to reproduce, breed <mnożyć =rozmnażać #to many
z-|dążać 131 to head (for); to make it in time <zdążyć =zdążyć ~ASP:ipf
rabarbar 26 rhubarb
komplet|-ować 87 to put together, to complete (a set) <komplet =skompletować ~VRB:ować
stewardesa 5 air stewardess
odchylić 47 to tilt back; (się) to deviate =odchylać
grusza 24 pear tree
transpłciowy 0 transgender <płeć
język|-o-|znaw|-stwo 15 linguistics <język ~CMP:compound #language||know
w-|tyk|-ać 18 to stick in, to insert <wetknąć =wetknąć ~ASP:ipf #in|stick|(verb)
uzgadniać 38 to agree on, settle =uzgodnić
kaszl|-eć 632 to cough <kaszel #|(verb)
nie-|dba|-ły 48 careless, sloppy <dbać #||…-ed
z-|szyć 102 to sew up, to stitch; to staple <szyć =zszywać #together
klepka 1 stave, floorboard
schludny 6 neat, tidy
zdrow|-ieć 349 to get better, recover <zdrowy =wyzdrowieć ~VRB:eć
prze-|budow|-ywać 140 to rebuild, to convert <przebudować =przebudować ~ASP:ipf
Łotysz 677 Latvian (a man) <Łotwa
Angiel|-ka 1 Englishwoman <Anglik ~SFX:fem
defibrylator 51 defibrillator
pojemny 6 capacious, roomy
sprzeczać 27 (się) to bicker
podkradać 25 to pilfer; (się) to sneak up =podkraść
humanistyka 22 the humanities
ujm|-ujący 21 charming, winning <ujmować ~PART:acy
przygnębić 39 to depress =przygnębiać
więdnąć 934 to wither, wilt =zwiędnąć
wy-|szeptać 341 to whisper <szeptać =szeptać #out
ziewać 25 to yawn =ziewnąć
przecierać 25 to wipe; to wear through; (się) to wear thin; to clear up (of the sky) =przetrzeć
s-|kalecz|-enie 3 cut, small wound <skaleczyć ~NOM:vn
ciskać 25 to hurl
u-|wieńcz|-yć 14 to crown, to top off <wieńczyć =wieńczyć ~ASP:pf
s-|konsumować 10 to consume <konsumować =konsumować ~ASP:pf
pochyl|-nia 31 ramp (for wheelchairs) <pochylić ~SFX:place
młyn|-arz 35 miller <młyn ~SFX:arz
od-|kurz|-yć 14 to vacuum, to dust <kurz =odkurzać #away||(verb)
za-|bieg|-any 0 rushed off one’s feet <biegać ~PART:ny #too much|run
warczeć 135 to growl =warknąć
tuczyć 903 to be fattening; to fatten =utuczyć
za-|przyjaźn|-iać 25 (się) to make friends <zaprzyjaźnić =zaprzyjaźnić ~ASP:ipf #||keep …ing
za-|sygnal|-izować 10 to signal <sygnalizować =sygnalizować ~ASP:pf
schnąć 831 to get dry, to dry =wyschnąć
bagietka 1 baguette
trącić 285 to nudge, to touch lightly =trącać
zatapiać 38 to sink (a ship); to flood =zatopić
niepoczytalny 0 of unsound mind
błyskot|-ka 1 trinket <błyskać ~NOM:ek
prze-|liter|-ować 93 to spell (out) <literować =literować #through
chwiać 529 to shake, sway; (się) to wobble
lw|-ica 24 lioness <lew ~SFX:fem
rozluźniać 18 to loosen; (się) to relax =rozluźnić
spójnik 16 conjunction
przed-|się|wziąć 797 to undertake <wziąć #before|self|take
s-|kraw|-ać 78 to shave off, to cut off (in thin layers) <krajać #off|cut|(verb)
przy-|darz|-ać 27 (się) to happen (to somebody) <przydarzyć =przydarzyć ~ASP:ipf #||keep …ing
u-|rad|-ować 65 to gladden, delight; (się) to be delighted <radować =radować #done|glad|make
prze-|chwal|-ać 25 (się) to boast, show off <chwalić ~ASP:ipf #too much||keep …ing
o-|puchnąć 238 to swell up <puchnąć =puchnąć #all around
sam|-o-|obsług|-owy 0 self-service <obsługa ~CMP:compound #self||service
przy-|puszcz|-alny 0 presumable, probable <przypuszczać ~ADJ:alny
po-|trząsnąć 276 to shake (once), to give a shake <trząść =potrząsać
osobn|-ość 9 (na osobności) in private <osobny ~SFX:osc
obgadywać 219 to talk (about somebody) behind their back (informal) =obgadać
Czesz|-ka 1 Czech (woman) <Czech ~SFX:fem
praw|-o-|rząd|-ny 0 law-abiding, lawful <rząd ~CMP:compound #law||order
przezwyciężać 25 to overcome =przezwyciężyć
łakomy 40 greedy (for food)
z-|węz|-ić 118 to make narrower, to take in (clothes); (się) to get narrower <wąski =zwężać ~VRB:ić #make|narrow
ś-|cier|-ka 1 cloth, dishcloth <ścierać ~NOM:ek
roz-|gryźć 466 to bite open; to figure out (informal) <gryźć #apart
rąbek 19 hem, edge
wy-|pędzać 38 to drive out, to expel <wypędzić =wypędzić ~ASP:ipf
przypalać 38 to burn, singe; (się) to get burnt (of food) =przypalić
hucz|-ny 6 grand, lively (of a party) <huk ~ADJ:ny #loud noise
bez-|owoc|-ny 0 fruitless <owoc ~ADJ:ny
pian|-ist|-ka 1 pianist (a woman) <pianista ~SFX:fem
s-|treszcz|-ać 25 to summarise; (się) to be brief, to keep it short <streścić =streścić ~ASP:ipf #||keep …ing
po-|jedn|-ać 33 to reconcile; (się) to make peace <jednać =jednać #make
prze-|palić 47 to burn through; (się) to burn out, blow (a bulb) <palić =przepalać #through|burn
s-|plat|-ać 7 to interlace, to weave together <spleść =spleść ~ASP:ipf #together|weave|keep …ing
kreślić 312 to draw, to sketch =nakreślić
u-|praszać 27 to ask, to request (on notices) <prosić #(faded)
wypaczać 25 to warp, distort =wypaczyć
abstynent 44 teetotaller
kefir 26 kefir (a fermented milk drink)
po-|irytować 10 to irritate <irytować =irytować #done
wy-|korzen|-ić 96 to eradicate <korzeń #out|root|(verb)
roz-|bawi|-ony 45 amused <rozbawić ~PART:ny
statystyk 17 statistician <statystyka
po-|ganiać 54 to hurry (someone) along, to urge on <pogonić =pogonić ~ASP:ipf
ś-|cisz|-yć 14 to turn down (the sound) <cichy =ściszać ~VRB:ić #down
poluzować 10 to loosen; (się) to come loose
po-|zmywać 235 to do the washing-up <zmywać =zmywać ~ASP:pf
nie-|wy-|kształc|-ony 45 uneducated <wykształcony ~ADJ:neg
ochładzać 25 to cool; (się) to get colder =ochłodzić
lutnia 31 lute
do-|praw|-ić 300 to season (food) <prawić =doprawiać #extra|make right|(verb)
mał|-o-|mów|-ny 0 taciturn <mówić ~CMP:compound #little||speak
trój|-a 321 a three at school, a C (informal) <trzy #three|(noun)
żonglować 106 to juggle
o-|patr|-ywać 140 to dress (a wound) <opatrzyć =opatrzyć ~ASP:ipf
zwichnąć 90 to dislocate (a joint)
wrzeciono 15 spindle
kum 58 godfather of one’s child; crony
skinąć 146 to nod, beckon
bełkot|-ać 506 to gabble, slur <bełkot #|(verb)
jedyn|-acz|-ka 1 only child (a girl) <jedynak ~SFX:fem
Island|-czyk 17 Icelander <Islandia ~SFX:inhab
mejl 137 e-mail
s-|topnieć 220 to melt away <topnieć =topnieć #done
u-|nie-|waż|-n|-iać 25 to annul, cancel <unieważnić =unieważnić ~ASP:ipf #||||keep …ing
wy-|leźć 488 to climb out, crawl out (informal) <leźć =wyłazić #out
od-|holować 10 to tow away <holować =odholowywać #away
ze-|skoczyć 82 to jump down, to jump off <skoczyć =zeskakiwać #down
nie-|łaska 22 disfavour, disgrace <łaska ~ADJ:neg
roz-|propagować 10 to promote, to spread, to popularise <propagować =propagować ~ASP:pf
nie-|z-|włocz|-ny 0 immediate, prompt <zwlekać ~ADJ:ny
ob-|jaśn|-ić 39 to explain, clarify <jasny =objaśniać ~VRB:ić #make|clear
ślep|-iec 124 blind man (bookish; the neutral word is niewidomy) <ślepy #blind|one who
za-|kwater|-ować 10 to accommodate, put up <kwatera ~VRB:ować #to a place
po-|spiesz|-ny 0 fast (of a train); hurried <pospieszyć ~ADJ:ny
kołatać 646 to knock (bookish); to rattle
z-|szy|-wać 38 to sew up, to stitch; to staple <zszyć =zszyć ~ASP:ipf #together|sew|keep …ing
nie-|po-|słusz|-ny 0 disobedient <posłuszny ~ADJ:neg #not|(faded)|listen|(adjective)
fig|-owy 0 fig <figa ~ADJ:owy
Szwed|-ka 1 Swede (woman) <Szwed ~SFX:fem
ciemn|-o-|niebieski 11 dark blue <niebieski ~CMP:compound #dark||blue
u-|siedzieć 917 to sit still <siedzieć #managing it|sit
o-|cal|-ać 25 to save, rescue <ocalić =ocalić ~ASP:ipf #||keep …ing
u-|gośc|-ić 79 to entertain (guests) <gościć =gościć ~ASP:pf
wy-|wieść 967 to derive; (się) to come (from: z) <wieść =wywodzić #out
szarlatan 53 charlatan, quack
pustoszyć 71 to lay waste <pusty =spustoszyć
pod-|słuchać 33 to overhear, eavesdrop on <słuchać =podsłuchiwać #secretly
za-|kwitać 78 to come into bloom <zakwitnąć =zakwitnąć ~ASP:ipf
od-|rzec 723 to reply (literary) <rzec #back
nie-|wybacz|-alny 0 unforgivable <wybaczać ~ADJ:alny
star|-o-|mod|-ny 6 old-fashioned <moda ~CMP:compound #old||fashion
roz-|mow|-ny 6 talkative <rozmowa ~ADJ:ny
fotogeniczny 0 photogenic
wy-|płukać 476 to rinse (out) <płukać =płukać #out
nie-|zauważ|-alny 0 imperceptible <zauważalny ~ADJ:neg #not|notice|-able
podejrz|-liwy 40 suspicious, mistrustful <podejrzewać ~ADJ:liwy #suspect
pożywny 6 nutritious
konfrontować 87 to confront, to compare =skonfrontować
zadość|uczyn|-ić 203 to make amends; to satisfy, to meet (a request, a demand) (bookish) <uczynić #enough|do
rozwiewać 91 to dispel (doubts); to blow away, scatter; (się) to lift, to vanish (of fog, hopes) =rozwiać
siemię 277 seed (flax, hemp)
prze-|kląć 347 to curse <kląć =przeklinać #(faded)
roz-|głasz|-ać 38 to spread (news), to make public <rozgłosić =rozgłosić ~ASP:ipf #||keep …ing
staran|-n|-ość 9 care, diligence <staranny ~SFX:osc
za-|pędz|-ić 240 to drive (somewhere), chase; (się) to go too far, to get carried away <pędzić =zapędzać #to a place|drive|(verb)
wymazywać 140 to erase, rub out =wymazać
kursor 51 cursor
wy-|pracow|-ywać 140 to work out, to develop <wypracować =wypracować ~ASP:ipf
z-|niż|-yć 108 to lower; (się) to come lower; to stoop (to: do) <niski =zniżać ~VRB:ić #down|low
makulatura 28 waste paper
koł|-acz 59 round cake for feast days <koło ~SFX:tool
rekonstruować 87 to reconstruct =zrekonstruować
bieg|-acz|-ka 1 runner (woman) <biegacz ~SFX:fem
kłak 16 tuft (of hair, of fur)
kapować 111 to get it, understand; to inform (on) (slang)
wnuczę 127 grandchild <wnuk
bankrut|-ować 157 to go bankrupt <bankrut =zbankrutować ~VRB:ować
wy-|tresować 65 to train (an animal) <tresować =tresować #done
pod-|jadać 54 to nibble, snack <jeść #secretly
przy-|mus|-ić 98 to force, to compel (to: do) <musieć =przymuszać #to|have to|(verb)
golf|-ista 42 golfer <golf ~INTL:ista
potrącać 228 to jostle; to deduct =potrącić
przepełniać 27 to overfill =przepełnić
wściec 949 (się) to get furious =wściekać
z-|mroz|-ić 1012 to chill, freeze (something) <mrozić =mrozić #done
za-|wozić 987 to take, drive (to a place) <wozić =zawieźć #to a place
mak|-owiec 143 poppy-seed cake <mak #|thing
za-|świadcz|-yć 108 to testify, certify <świadczyć =zaświadczać #done
z-|grzesz|-yć 82 to sin <grzeszyć =grzeszyć #done
o-|ciepl|-ić 237 to warm; to insulate; (się) to get warmer <ciepły =ocieplać ~VRB:ić #make
prze-|wod|-nicz|-ka 1 guide (a woman) <przewodnik ~SFX:fem
marn|-ość 9 vanity, worthlessness <marny ~SFX:osc
na-|krzyczeć 302 to shout (at: na) <krzyczeć #onto
nie-|rozważny 0 reckless, thoughtless <rozważny ~ADJ:neg
myśl|-nik 16 dash <myśl ~SFX:nik #thought
u-|tkać 33 to weave <tkać =tkać ~ASP:pf
z-|marszczyć 14 to wrinkle, crease <marszczyć =marszczyć #done
przy-|szyć 102 to sew on <szyć =przyszywać #onto
upuszczać 25 to drop, let fall =upuścić
pasierbica 24 stepdaughter
podziewać 27 (się) to get to, to be (where?) <podziać =podziać
utykać 25 to limp
moc|-arz 35 strongman <moc ~SFX:arz
rdz|-ewieć 349 to rust <rdza =zardzewieć #rust
zaręczać 27 to vouch; (się) to get engaged =zaręczyć
po-|ślub|-iać 91 to marry, to wed <poślubić =poślubić ~ASP:ipf #||keep …ing
bruksel|-ka 1 Brussels sprouts <Bruksela ~SFX:owka #Brussels|thing
szkic|-ownik 16 sketchbook <szkic ~SFX:nik
za-|rekomendować 10 to recommend <rekomendować =rekomendować ~ASP:pf
przeciw-|deszcz|-owy 0 rain (as in rain jacket) <deszcz ~NPFX:degree #|rain|(adjective)
pod-|wozić 764 to give a lift <wozić =podwieźć #up to
błyskać 104 to flash =błysnąć
ścielić 884 to make (a bed) =pościelić
roz-|mieszczać 38 to place, distribute <rozmieścić =rozmieścić ~ASP:ipf #around|place
prze-|świetl|-ić 237 to X-ray; to overexpose <światło =prześwietlać #through||(verb)
roz-|gniew|-any 0 angry <rozgniewać ~PART:ny
o-|pak|-ować 10 to wrap up <pakować #all around
kobyła 114 mare
chiń|-szcz|-yzna 112 Chinese food; double Dutch <chiński ~SFX:ina #China|of …
elokwentny 6 eloquent
za-|drżeć 491 to tremble, to shudder <drżeć =drżeć ~ASP:pf
z-|mrużyć 14 to screw up (one’s eyes) <mrużyć =mrużyć #done
za-|kręt|-ka 1 screw cap <zakręcić ~NOM:ek
z-|równ|-ywać 173 to make level or equal; to equate <zrównać =zrównać ~ASP:ipf
wybrzydzać 54 to be fussy (informal) <brzydzić
prze-|mocz|-yć 14 to soak through <moczyć #through
zbawiać 54 to save, to redeem <zbawić =zbawić
wiater|-ek 23 light breeze <wiatr ~DIM:m
przełykać 25 to swallow =przełknąć
do-|noś|-ny 6 loud, resounding <donosić ~ADJ:ny #as far as|carry
trudz|-ić 901 to trouble (bookish); (się) to take the trouble (bookish) <trud #|(verb)
z-|grup|-ować 10 to group, bring together <grupa ~VRB:ować #together
ob-|gryzać 54 to gnaw, bite (one’s nails) <obgryźć =obgryźć ~ASP:ipf #all around|bite
roz-|pamięt|-ywać 173 to dwell on (the past) <pamiętać ~ASP:ipf #in all directions
hydrant 8 fire hydrant
gaz|-ować 103 to carbonate (a drink); to gas <gaz ~VRB:ować
mleć 694 to grind, to mince (in everyday speech often mielić) =zemleć
za-|dręczać 54 to torment, plague <dręczyć #to death
skocz|-ny 6 lively (music) <skok ~ADJ:ny
ob-|gadać 99 to talk over; to talk (about somebody) behind their back (both informal) <gadać =obgadywać #all around
wy-|egzekwować 81 to enforce <egzekwować =egzekwować ~ASP:pf
z-|rehabilitować 10 to rehabilitate <rehabilitować =rehabilitować ~ASP:pf
w-|lat|-ywać 122 to fly in <latać =wlecieć ~ASP:ipf #in
za-|walać 54 to mess up, to fail; (się) to collapse <zawalić =zawalić ~ASP:ipf #over|topple
nie-|uprzejmy 0 impolite, rude <uprzejmy ~ADJ:neg
przyszł|-o-|rocz|-ny 0 next year’s <rok ~CMP:compound #coming||year
wy-|wiercić 70 to drill (a hole) <wiercić =wiercić #out
o-|budować 10 to enclose, to build a casing around <budować #around
tokij|-ski 11 Tokyo, of Tokyo <Tokio ~ADJ:ski
po-|brudz|-ić 240 to make dirty, soil; (się) to get dirty <brudzić =brudzić #done
za-|absorbować 10 to absorb <absorbować =absorbować #done
przy-|piln|-ować 81 to guard, to watch over, to look after <pilnować =pilnować ~ASP:pf #|careful
jedn|-ać 27 to reconcile; to win over <jeden =pojednać #|(verb)
po-|segregować 65 to sort (rubbish, papers) <segregować =segregować ~ASP:pf
Korean|-ka 1 Korean (woman) <Koreańczyk ~SFX:fem
snob 366 snob
pływ|-acz|-ka 1 swimmer (a woman) <pływak ~SFX:fem
semafor 51 railway signal
wkradać 27 (się) to creep in =wkraść
s-|policzk|-ować 10 to slap in the face <policzkować =policzkować #done|cheek
s-|kalecz|-yć 14 to cut, to hurt (a finger) <kaleczyć =kaleczyć ~ASP:pf
z-|gryźć 466 to bite through, to crack (a nut) <gryźć
mknąć 429 to speed along
s-|po-|żyć 102 to consume, to eat (formal) <żyć =spożywać #done|(faded)
suseł 868 ground squirrel (spać jak suseł: to sleep like a log)
giąć 589 to bend =zgiąć
Kanadyj|-ka 1 Canadian (woman) <Kanadyjczyk ~SFX:fem
wpędzać 25 to drive somebody (into debt, despair: w) =wpędzić
komis 4 second-hand shop
wz-|broni|-ony 45 forbidden (on signs) <wzbronić ~PART:ny
za-|nurk|-ować 93 to dive <nurkować =nurkować #starting
Węgier|-ka 1 Hungarian (woman) <Węgier ~SFX:fem
wy-|dych|-ać 228 to breathe out, to exhale #out|breathe|(verb)
wskrzeszać 25 to bring back to life =wskrzesić
s-|plunąć 146 to spit <plunąć #(faded)
skunks 66 skunk
prząść 794 to spin (thread)
roztropny 6 prudent, sensible
Norweż|-ka 1 Norwegian (woman) <Norweg ~SFX:fem
koledż 62 college
za-|rumien|-ić 351 (się) to blush; to brown (of food) <rumienić =rumienić #done
przygnębiać 104 to depress =przygnębić
rozpakowywać 219 to unpack, unwrap; (się) to unpack (one’s things) =rozpakować
powieści|-o-|pisarz 35 novelist <powieść ~CMP:compound #novel||writer
rozpostrzeć 468 to spread out (bookish)
przy-|musz|-ać 123 to force, to compel (to: do) <przymusić =przymusić ~ASP:ipf #||keep …ing
komercja 2 commercialism
po-|instruować 65 to instruct <instruować =instruować ~ASP:pf
spłukiwać 853 to rinse off, flush =spłukać
portmonetka 1 purse (for coins)
po-|macać 119 to feel, to touch (with the hands) <macać #done
sześć|-dziesiąt|-ka 1 (number) sixty; sixtieth birthday <sześćdziesiąt #||thing
za-|konserwować 10 to preserve <konserwować =konserwować ~ASP:pf
cich|-nąć 531 to grow quiet, die down <cichy =ucichnąć ~VRB:eć #quiet|become
jagnię 127 lamb (the animal)
od-|dzwan|-iać 27 to call back <dzwonić =oddzwonić #back|ring
kieszon|-k|-owiec 124 pickpocket <kieszonka ~SFX:agent
nie-|zgrabny 0 ungainly, clumsy <zgrabny ~ADJ:neg
duszny 6 stuffy, close
u-|knuć 102 to hatch (a plot) <knuć =knuć #done
po-|spacer|-ować 93 to go for a stroll <spacerować #a while
gnieść 597 to crumple; to knead =pognieść
roz-|tapi|-ać 54 to melt; (się) to melt away <roztopić =roztopić ~ASP:ipf #apart|melt|(verb)
kursywa 5 italics
obój 94 oboe
nastroić 165 to tune; to put in a mood =nastrajać
po-|plam|-ić 300 to stain <plamić =plamić #all over
forem|-ka 1 (biscuit) cutter, little mould <forma ~DIM:fn
za-|prze-|stawać 982 to stop, to cease <zaprzestać =zaprzestać ~ASP:ipf
żałość 9 sorrow, grief
łasy 0 greedy, partial (to: na)
powidła 786 plum butter, thick plum jam
kąsać 54 to bite =ukąsić
na-|pędzić 205 to drive; to give (someone a fright) <pędzić =napędzać #|drive
licz|-eb|-nik 16 numeral <liczba ~SFX:nik
roz-|zł|-ośc|-ić 469 to make angry; (się) to get angry <złościć =złościć #starting
wiel|-o-|języcz|-ny 0 multilingual <język ~CMP:compound #many||language
nie-|ostrożny 0 careless <ostrożny ~ADJ:neg
prze-|kłuć 102 to pierce <kłuć #through
mżawka 1 drizzle
od-|wozić 725 to drive (someone) to a place, to take home or back <odwieźć =odwieźć ~ASP:ipf
dociec 252 to find out, to get to the bottom of (bookish) =dociekać
u-|żądlić 237 to sting <żądlić =żądlić #done
prze-|świetl|-ać 123 to X-ray; to overexpose <prześwietlić =prześwietlić ~ASP:ipf #||keep …ing
za-|błądz|-ić 205 to lose one’s way <błądzić =błądzić #(faded)
tornister 189 satchel
jedn|-o-|głoś|-ny 0 unanimous <głos ~CMP:compound #one||voice
za-|rdz|-ewieć 141 to go rusty <rdzewieć =rdzewieć #over
opleść 273 to wind round =oplatać
żurawin|-owy 0 cranberry (juice, jelly) <żurawina ~ADJ:owy
dźgać 25 to stab, jab =dźgnąć
cykoria 2 chicory
wy-|najd|-ować 402 to invent; to find <wynaleźć =wynaleźć ~ASP:ipf #||keep …ing
za-|chmurz|-ony 45 overcast, cloudy <zachmurzyć ~PART:ny
przy-|słuch|-iwać 463 (się) to listen in, to listen closely <słuchać ~ASP:ipf #close by
Laponia 2 Lapland
wyjrzeć 491 to look out
akt|-ówka 1 briefcase <akta ~SFX:owka #files|thing
z-|więd|-ły 48 withered, wilted <zwiędnąć ~PART:ly #done|wither|that has …
wy-|doić 434 to milk <doić =doić #done
tresować 103 to train (an animal) =wytresować
za-|areszt|-ować 65 to arrest <aresztować =aresztować #done
u-|kąsić 98 to bite, sting (of a snake, an insect) <kąsać =kąsać #(faded)
wyładowywać 140 to unload =wyładować
w-|tapi|-ać 25 to melt into; (się) to blend in <wtopić =wtopić ~ASP:ipf #in|melt|(verb)
u-|prać 916 to wash (clothes) <prać =prać #done
u-|zbrajać 38 to arm; to equip <uzbroić =uzbroić ~ASP:ipf #|arms, gear
umarzać 486 to write off (a debt); to discontinue (proceedings) =umorzyć
przy-|szykować 65 to prepare, to get ready; (się) to get (oneself) ready <szykować =szykować ~ASP:pf
jęknąć 89 to give a groan =jęczeć
nie-|gaz|-owany 0 still (of water) <gazowany ~ADJ:neg
wy-|ganiać 25 to banish, drive out <wygnać =wygnać ~ASP:ipf #|drive, chase
z-|nowelizować 65 to amend (a law) <nowelizować =nowelizować ~ASP:pf
lunąć 196 to pour down (of rain) <lać
prze-|szczęśliwy 0 overjoyed <szczęśliwy #very
schylić 342 to bow (one’s head); (się) to bend down =schylać
garnąć 586 (się) to cling (to), to be drawn (to)
z-|mocz|-yć 14 to wet, soak <moczyć =moczyć #done
Grecz|-ynka 1 Greek (woman) <Grek ~SFX:fem
grodzić 604 to fence =ogrodzić
za-|świadcz|-ać 104 to testify, certify <zaświadczyć =zaświadczyć ~ASP:ipf #||keep …ing
za-|marz|-ły 48 frozen <zamarznąć ~PART:ly #over|freeze|that has …
Belgij|-ka 1 Belgian (woman) <Belgia ~SFX:fem
nie-|sta|-ły 48 changeable, inconstant <stały ~ADJ:neg
przestrzec 455 to warn (against: przed) =przestrzegać
feminista 42 feminist (a man)
wy-|gad|-any 0 glib, never lost for words (informal) <gadać ~PART:ny #out
schylać 54 to bow (one’s head); (się) to bend down =schylić
we-|tk|-nąć 90 to stick in, to insert <tknąć =wtykać #in|stick|(verb)
wiwatować 153 to cheer
zrzekać 91 (się) to renounce, give up =zrzec
za-|tweet|-ować 93 to tweet <tweetować =tweetować ~ASP:pf
Brazylij|-ka 1 Brazilian (woman) <Brazylijczyk ~SFX:fem
dent|-yst|-ka 1 dentist (a woman) <dentysta ~SFX:fem
kłót|-liwy 40 quarrelsome <kłócić ~ADJ:liwy
po-|gnieść 273 to crumple <gnieść =gnieść #done
sond|-ować 106 to probe, to sound out <sonda =wysondować ~VRB:ować
o-|ślep|-nąć 166 to go blind <ślepnąć =ślepnąć ~VRB:eć #done|blind|become
za-|kłopot|-any 0 embarrassed, puzzled <zakłopotać ~PART:ny #make|trouble
nie-|ostrożn|-ość 9 carelessness <ostrożność ~ADJ:neg
diabetyk 17 diabetic
skorek 110 earwig
z-|dmuch|-nąć 350 to blow out (a candle) <dmuchnąć #off
pn|-iak 16 tree stump <pień #|thing
pod-|kusić 446 to tempt <kusić #(faded)
po-|kruszyć 180 to crumble, to crush; (się) to crumble <kruszyć =kruszyć ~ASP:pf
leźć 670 to trudge, crawl (informal)
prze-|dłuż|-acz 59 extension lead <przedłużać ~SFX:tool #past|long
nie-|sam|-o-|dziel|-ny 0 dependent on others <samodzielny ~ADJ:neg
z-|głodn|-ieć 141 to get hungry <głodnieć =głodnieć ~VRB:eć #done|hungry|become
falafel 583 falafel
trut|-ka 1 poison (for rats) <truć ~NOM:ek
obrzydzić 50 to put (someone) off =obrzydzać
na-|ostrz|-yć 180 to sharpen <ostrzyć =ostrzyć #done
strach|-liwy 40 timid, easily scared <strach ~ADJ:liwy
tatuować 103 to tattoo =wytatuować
własn|-o-|ręcz|-ny 0 done or written with one’s own hand (e.g. a signature) <własny ~CMP:compound #own||hand
z-|operować 10 to operate (on) <operować =operować ~ASP:pf
Estoń|-czyk 17 Estonian (a man) <Estonia ~SFX:inhab
odgadywać 173 to guess (rightly) =odgadnąć
u-|lepić 300 to mould, to shape (and finish) <lepić =lepić ~ASP:pf
prędki 160 quick
Europej|-ka 1 European (woman) <Europejczyk ~SFX:fem
po-|puścić 453 to loosen; to let up <puścić =popuszczać #a little|let go
miauczeć 688 to miaow =zamiauczeć
stękać 54 to groan, to moan =stęknąć
po-|sklejać 235 to stick back together (piece by piece) <sklejać #one by one
schładzać 123 to chill, cool =schłodzić
plam|-ić 408 to stain <plama =poplamić #|(verb)
bez-|czyn|-ny 0 idle, inactive <czynny ~ADJ:neg #without
po-|dept|-ać 444 to trample <deptać =deptać #all over|tread|(verb)
portier|-nia 31 porter’s lodge <portier ~SFX:place
agrest 88 gooseberry
przy-|szy|-wać 123 to sew on <przyszyć =przyszyć ~ASP:ipf #onto|sew|keep …ing
karcić 628 to scold, reprimand =skarcić
pod-|nóż|-ek 19 footstool <noga ~NPFX:place #under|foot|(noun)
sekund|-ka 1 a second, a moment <sekunda ~DIM:fn
krakać 651 to caw
widny 6 bright, well lit
uszczypnąć 83 to pinch <szczypać =szczypać
instruować 103 to instruct =poinstruować
Tallinn 64 Tallinn
akwizytor 29 door-to-door salesman
wz-|gardzić 240 to scorn, to spurn <gardzić =gardzić ~ASP:pf
wy-|kreślać 38 to cross out; to plot <wykreślić =wykreślić ~ASP:ipf
wy-|dąć 951 to puff out, to fill (a sail) <dąć #out|blow
żur 26 sour rye soup
perfekcjonista 42 perfectionist
prosię 127 piglet
u-|lecieć 162 to fly off; to slip (one’s mind) <lecieć =ulatywać #away
nad-|u-|ży|-ć 155 to abuse, misuse <użyć =nadużywać #too much|(faded)|use
cztero|list|-ny 0 four-leaf <liść ~CMP:number #four|leaf
po-|starz|-eć 141 (się) to age, grow older <starzeć =starzeć #done
pisnąć 239 to give a squeak <piszczeć =piszczeć
żółk|-nąć 426 to turn yellow <żółty ~VRB:eć #yellow|become
wy-|prasować 65 to iron <prasować =prasować ~ASP:pf
biwak|-ować 111 to camp <biwak ~VRB:ować
ob-|lodz|-ić 50 to cover with ice; (się) to ice over <lód #all over|ice|(verb)
rzodkiew 365 radish, daikon
roz-|gniew|-ać 235 to anger; (się) to get angry <gniewać =gniewać #starting
piknik|-owy 0 picnic <piknik ~ADJ:owy
łatw|-o-|wier|-ny 0 gullible <wierzyć ~CMP:compound #easy||believe
transformować 188 to transform
ustatkować 10 (się) to settle down
dokuczyć 108 to tease, to annoy; to give trouble =dokuczać
pytaj|-nik 16 question mark <pytać ~SFX:nik #ask
Dun|-ka 1 Dane (woman) <Duńczyk ~SFX:fem
za-|wyć 155 to howl <wyć =wyć #starting
warknąć 89 to growl, snarl =warczeć
Irland|-ka 1 Irishwoman <Irlandia ~SFX:fem
od-|żyw|-ić 41 to nourish <żywić =odżywiać #back
roz-|mroz|-ić 118 to defrost, to thaw <mrozić =rozmrażać #un-
emocjon|-ować 157 to excite; (się) to be excited (about: INS) <emocja ~VRB:ować
nad-|gonić 203 to catch up on <gonić =nadganiać #(faded)
za-|mieść 273 to sweep up <mieść =zamiatać #all over
pod-|lizać 760 (się) to suck up (to: DAT) <lizać =podlizywać #up
ceber 189 tub, wooden pail (old word)
do-|ładow|-ywać 563 to top up (a phone) <doładować =doładować ~ASP:ipf
rozszczepiać 54 to split =rozszczepić
szalet 8 public toilet
od-|ciskać 25 to leave (a print, a mark); to press out <odcisnąć =odcisnąć ~ASP:ipf
Egipcjan|-ka 1 Egyptian (woman) <Egipcjanin ~SFX:fem
dziob|-ać 395 to peck <dziób #|(verb)
wy-|haftować 65 to embroider <haftować =haftować #done
na-|tykać 91 (się) to come across, to run into (na) <natknąć =natknąć ~ASP:ipf
ślep|-nąć 885 to go blind <ślepy =oślepnąć ~VRB:eć #blind|become
o-|świecać 54 to enlighten; to light up <oświecić =oświecić ~ASP:ipf
klęknąć 89 to kneel down =klękać
przy-|patrzyć 82 (się) to take a close look at <patrzeć =przypatrywać #close by
od-|radz|-ić 267 to advise against <radzić =odradzać #against
na-|boż|-ny 6 pious <bóg ~ADJ:ny #on|God
imperialista 42 imperialist
z-|restartować 81 to restart <restartować =restartować #done
łaskotki 125 being ticklish; tickling
bejsbol 359 baseball
od-|skoczyć 82 to jump aside, to jump back; to bounce off <skoczyć =odskakiwać #away
wrzasnąć 239 to yell out =wrzeszczeć
mur|-ować 103 to build in brick or stone <mur ~VRB:ować
alkohol|-icz|-ka 1 alcoholic (a woman) <alkoholik ~SFX:fem
po-|sol|-ić 304 to salt <solić =solić ~ASP:pf
sam|-o-|ucz|-ek 19 tutorial, teach-yourself book <uczyć ~CMP:compound #by oneself||learn
dwu|tysięcz|-ny 0 two-thousandth; (of the year) 2000 <tysiąc ~CMP:number #two|thousand|(adjective)
do-|ręcz|-ać 78 to deliver, hand over <doręczyć =doręczyć ~ASP:ipf #||keep …ing
pod-|kraść 445 to pilfer; (się) to sneak up <kraść =podkradać #secretly
firan|-a 5 net curtain (large) <firanka
wz-|braniać 27 to forbid; (się) to be reluctant <wzbronić =wzbronić ~ASP:ipf
ob-|lodz|-enie 3 icing, ice (on a road, on wings) <oblodzić ~NOM:vn #all over
s-|kombinować 93 to wangle, to get hold of <kombinować =kombinować ~ASP:pf
z-|ekran|-izować 65 to film (a book) <ekranizować =ekranizować #done
moskitiera 28 mosquito net
urażać 27 to offend, to hurt <urazić =urazić
roztargniony 45 absent-minded
przy-|syp|-ać 272 to cover, to bury (with something loose) <sypać =przysypywać #onto
przelewki 125 (to nie przelewki) this is no joke
średn|-ik 16 semicolon <średni #middle|thing
z-|więdnąć 1017 to wither, wilt <więdnąć =więdnąć #done
ochot|-nicz|-ka 1 volunteer (a woman) <ochotnik ~SFX:fem
prze-|filtr|-ować 10 to filter <filtrować =filtrować #through
umartwiać 54 (się) to mortify the flesh, deny oneself; to fret <martwić
wy-|smaż|-ony 45 well-done (of meat) <wysmażyć ~PART:ny #to the end|fry
przy-|patr|-ywać 298 (się) to watch closely, to look at <patrzeć =przypatrzyć ~ASP:ipf #close by
po-|pędzić 774 to rush off; to hurry (someone) <pędzić =pędzić ~ASP:pf #off|rush
z-|rekrutować 10 to recruit <rekrutować =rekrutować ~ASP:pf
huśtać 54 to swing, rock (somebody); (się) to swing
prze-|pędzać 25 to chase away, to drive off <przepędzić =przepędzić ~ASP:ipf
śmietn|-isko 61 rubbish tip <śmieć #rubbish|ground
lud|-ny 6 populous, crowded <lud ~ADJ:ny
remanent 8 stocktaking
Szwajcar|-ka 1 Swiss (woman) <Szwajcar ~SFX:fem
za-|telefon|-ować 93 to telephone, to call <telefonować =telefonować #done
rudz|-ik 60 robin (a small bird) <rudy ~DIM:m #ginger
szufla 316 shovel
wy-|krzyk|-nąć 89 to exclaim, cry out <krzyknąć =wykrzykiwać ~VRB:once #out|shout|once
Australij|-ka 1 Australian (woman) <Australijczyk ~SFX:fem
obibok 716 idler, layabout
za-|po-|czątkow|-ywać 298 to start, to initiate <zapoczątkować =zapoczątkować ~ASP:ipf
zrzędzić 1015 to grumble, nag
za-|mach|-nąć 89 (się) to swing (at) <machnąć #behind
waż|-ki 11 weighty <waga #weight|(adjective)
kas|-ownik 16 ticket validator <kasować ~SFX:nik
z-|nie-|czul|-ić 47 to anaesthetise, numb <nieczuły =znieczulać ~VRB:ić #make|not
na-|chyl|-ać 54 to bend, to tilt (something); (się) to bend over, to lean over <nachylić =nachylić ~ASP:ipf #||keep …ing
prze-|ciec 252 to leak, to seep through <ciec =przeciekać #through
papieros|-owy 0 cigarette <papieros ~ADJ:owy
nastrajać 27 to tune; to put in a mood <nastroić =nastroić
prze-|kąsić 798 to have a bite, to snack <kąsać #a little
za-|nucić 285 to hum (a tune) <nucić =nucić #starting
sknera 464 miser (informal)
wz-|lecieć 162 to fly up, to soar <lecieć #up
rozbawiać 27 to amuse, make laugh =rozbawić
o-|parz|-yć 14 to burn, to scald <parzyć =parzyć ~ASP:pf #|scald|(verb)
Serb|-ka 1 Serb (woman) <Serb ~SFX:fem
u-|lat|-ywać 122 to fly off; to slip (one’s mind) <ulecieć =ulecieć ~ASP:ipf
słon|-ica 24 female elephant <słoń ~SFX:fem
ś-|ciekać 104 to drip, to run down <ściec =ściec ~ASP:ipf
zapędzać 27 to drive (somewhere), chase =zapędzić
roz-|prost|-ować 10 to straighten, stretch (one’s legs) <prostować ~VRB:ić #apart|straight|make
ob-|su|-nąć 146 to let down, to lower; (się) to slip down, to slide down <sunąć =obsuwać #(faded)
rumiany 818 rosy, ruddy
Austr|-iacz|-ka 1 Austrian (woman) <Austriak ~SFX:fem
trącać 27 to nudge, to touch lightly =trącić
za-|gospodarow|-ywać 467 to develop (land), to put to use <zagospodarować =zagospodarować ~ASP:ipf
wyświadczyć 14 to do (somebody a favour) =wyświadczać
nie-|dogodny 0 inconvenient <dogodny ~ADJ:neg
farmaceut|-ka 1 pharmacist (woman) <farmaceuta ~SFX:fem
za-|sięgać 25 to seek (advice) <sięgać =zasięgnąć #(faded)
na-|rzecz|-e 92 dialect <rzec #(faded)|speak
daltonista 42 colour-blind person
za-|improwizować 65 to improvise <improwizować =improwizować #done
Rumun|-ka 1 Romanian (woman) <Rumun ~SFX:fem
korumpować 111 to corrupt =skorumpować
merdać 27 to wag (its tail)
pod-|pi|-ty 63 tipsy <podpić ~PART:ny #a little|drink
z-|dzwonić 253 (się) to talk on the phone, give each other a ring (informal) <dzwonić #together
za-|manifest|-ować 81 to demonstrate, to show <manifestować =manifestować ~ASP:pf
blefować 111 to bluff
ob-|wiesić 438 to hang (something) all round, to deck <wieszać =obwieszać
u-|warzyć 14 to brew <warzyć =warzyć ~ASP:pf
przy-|rastać 27 to grow, to increase; to grow onto, to stick <przyrosnąć =przyrosnąć ~ASP:ipf
sezam|-owy 0 sesame <sezam ~ADJ:owy
od-|cedzić 267 to strain, to drain (pasta) <cedzić =odcedzać #away
za-|pożycz|-ać 25 to borrow (a word, an idea); (się) to run into debt <zapożyczyć =zapożyczyć ~ASP:ipf #(faded)|borrow|keep …ing
roz-|głos|-ić 446 to spread (news), to make public <głosić =rozgłaszać #to many
prze-|jawić 183 to display, to manifest <jawić =przejawiać #through
za-|kpić 241 to mock <kpić =kpić ~ASP:pf
u-|czu|-l|-ać 104 to make sensitive, to cause an allergy <uczulić =uczulić ~ASP:ipf #|||keep …ing
zakażać 25 to infect, to contaminate <zakazić =zakazić
po-|siać 266 to sow, to spread <siać =siać ~ASP:pf
po-|bujać 119 to rock for a while <bujać =bujać ~ASP:pf
Meksykan|-ka 1 Mexican (woman) <Meksykanin ~SFX:fem
maszynistka 1 typist <maszyna
wy-|meldować 81 (się) to check out <meldować =wymeldowywać #out
do-|lat|-ywać 122 to get there (by air); to reach (of a sound, a ball) <dolecieć =dolecieć ~ASP:ipf
zdyszany 0 out of breath
czepić 193 (się) to latch on to, to cling (to) =czepiać
nie-|z-|mier|-ny 0 immense <zmierzyć ~ADJ:ny #not|done|measure|-able
tempura 28 tempura
chybiać 91 to miss (a target) =chybić
prze-|sąd|-ny 6 superstitious <przesąd ~ADJ:ny #beforehand|judgement|of …
za-|pomin|-al|-ski 11 forgetful <zapominać #behind|remember||given to …
separować 225 to separate =odseparować
synoptyk 17 weather forecaster
zaćmić 39 to eclipse, outshine =zaćmiewać
niknąć 710 to fade, to disappear =zniknąć
za-|chichotać 341 to giggle <chichotać =chichotać #starting
pustoszeć 349 to empty, become deserted <pusty =opustoszeć
prze-|palać 54 to burn through; (się) to burn out, blow (a bulb) <przepalić =przepalić ~ASP:ipf #through|burn
za-|piać 280 to crow <piać =piać #starting
wryty 63 (jak wryty) rooted to the spot
wy-|głup|-ić 193 (się) to make a fool of oneself <głupi =wygłupiać ~VRB:ić #(faded)
po-|sil|-ić 342 (się) to have a bite, to refresh oneself <siła =posilać #make||(verb)
ukłonić 253 (się) to bow; to greet =kłaniać
pod-|lecieć 162 to fly up (to); to run up (to) (informal) <lecieć =podlatywać #up to
grom|-ić 605 to rebuke, to thunder at; to crush (an enemy, a team) <grom #|(verb)
roz-|mijać 27 (się) to miss each other; to diverge <mijać =rozminąć #apart
za-|dąć 973 to blow (a horn) <dąć #starting|blow
kłapać 395 to snap, to flap
za-|meldowa|-nie 325 registration of residence <zameldować ~NOM:vn
sznur|-ować 103 to lace up <sznur =zasznurować ~VRB:ować
zaludniać 54 to populate =zaludnić
śnież|-yć 480 to snow <śnieg #snow|(verb)
Hindus|-ka 1 Indian (woman from India) <Hindus ~SFX:fem
s-|karcić 279 to scold, reprimand <karcić =karcić #done
za-|smuc|-ać 27 to sadden; (się) to become sad <zasmucić =zasmucić ~ASP:ipf #done|sadden|keep …ing
szczątek 19 remnant, fragment
ob-|suwać 27 to let down, to lower; (się) to slip down, to slide down <obsunąć =obsunąć ~ASP:ipf
roz-|mraż|-ać 54 to defrost, to thaw <rozmrozić =rozmrozić ~ASP:ipf #||keep …ing
restartować 111 to restart =zrestartować
u-|tyć 155 to put on weight <tyć =tyć #done
wulkanizacja 2 tyre repairs; vulcanisation
czerwien|-ić 548 to redden; (się) to blush <czerwony =zaczerwienić ~VRB:ić
u-|trącić 285 to knock off; (informal) to scupper, to block <trącić =utrącać
buchnąć 89 to burst out, to billow (of flames, smoke) <buchać =buchać
za-|gwizdać 974 to whistle <gwizdać =gwizdać #starting
nowelizować 711 to amend (a law) =znowelizować
zelżeć 141 to ease off, let up (bookish)
rehabilitować 287 to rehabilitate =zrehabilitować
za-|grzmieć 493 to thunder (once), to boom <grzmieć =grzmieć #suddenly
Turcz|-ynka 1 Turk (woman) <Turek ~SFX:fem
za-|drwić 241 to mock, jeer (at: z) <drwić =drwić #done
dom|-o-|krąż|-ca 43 door-to-door salesman, pedlar <dom ~CMP:compound #house||circle
przy-|s|-nąć 239 to doze off, to nod off #a little|sleep|(verb)
za-|ciekaw|-iać 27 to interest, to intrigue <zaciekawić =zaciekawić ~ASP:ipf #||keep …ing
do-|słyszeć 302 to catch, hear properly <słyszeć #as far as
po-|farb|-ować 65 to dye <farbować =farbować #done
odraczać 54 to postpone, adjourn (formal) =odroczyć
na-|radz|-ać 27 (się) to confer, to talk a matter over <naradzić =naradzić ~ASP:ipf #||keep …ing
mrużyć 265 to screw up (one’s eyes) =zmrużyć
prze-|zwać 802 to call names, to nickname <zwać =przezywać #over again
haust 88 gulp
do-|kańcz|-ać 91 to finish, to complete <dokończyć =dokończyć ~ASP:ipf #||keep …ing
samoobsługa 49 self-service <obsługa
za-|my|-dl|-ić 433 to cover with soap (zamydlić komuś oczy, to deceive) <mydlić
pełn|-o-|sprawn|-y 0 able-bodied <sprawny ~CMP:compound #full||able
Chorwat|-ka 1 Croat (woman) <Chorwat ~SFX:fem
ze-|skak|-iwać 999 to jump down, to jump off <zeskoczyć =zeskoczyć ~ASP:ipf
dziesięcio|minut|-owy 0 ten-minute <minuta ~CMP:number #ten|minute
za-|szczekać 119 to bark, give a bark <szczekać =szczekać ~ASP:pf
uniezależniać 91 to make independent =uniezależnić
Białorusin|-ka 1 Belarusian (woman) <Białorusin ~SFX:fem
dozwalać 27 to allow, to permit <dozwolić =dozwolić
do-|skoczyć 82 to leap up (to), to reach with a jump <skoczyć =doskakiwać #up to
klapek 19 flip-flop, slider
Litwin|-ka 1 Lithuanian (woman) <Litwin ~SFX:fem
par|-o-|statek 23 steamship <statek ~CMP:compound #steam||ship
u-|baw|-ić 193 to amuse (greatly); (się) to have a good laugh <bawić #done
kłopot|-ać 640 to trouble; (się) to worry (bookish) <kłopot #|(verb)
ś-|ciemn|-ić 328 to fib (informal); to darken; (się) to get dark <ciemny =ściemniać ~VRB:ić #down
strzykać 27 to squirt; to twinge
policzk|-ować 111 to slap in the face <policzek =spoliczkować ~VRB:ować
po-|czerwien|-ieć 141 to go red, flush <czerwienieć =czerwienieć #done
za-|czaić 492 (się) to lie in wait; to get it, to understand (informal) <czaić =czaić #done
wagar|-ować 111 to play truant <wagary ~VRB:ować
Arab|-ka 1 Arab (woman) <Arab ~SFX:fem
ze-|złościć 469 to make angry; (się) to get angry (with: na) <złościć =złościć #done|make angry
wzburzać 27 to agitate, outrage =wzburzyć
plunąć 196 to spit <pluć =pluć
po-|puszczać 27 to loosen; to let up <puszczać =popuścić #a little|let go
do-|praw|-iać 123 to season (food) <doprawić =doprawić ~ASP:ipf #||keep …ing
roz-|gląd|-nąć 89 (się) to look around (in the south, for rozejrzeć się) =rozglądać ~PFX:roz #around|look
gwar|-ny 6 noisy, bustling <gwar ~ADJ:ny
mam|-iny 0 mum’s <mama #mum|of …
do-|brnąć 89 to struggle through (to: do) <brnąć #as far as
Wietnam|-ka 1 Vietnamese (woman) <Wietnam ~SFX:fem
podbiał 37 coltsfoot
ideogram 4 ideogram
s-|tchórz|-yć 82 to chicken out <tchórzyć =tchórzyć #done
liter|-ować 111 to spell <litera =przeliterować ~VRB:ować
za-|suw|-ka 1 small bolt (on a door) <zasuwa ~DIM:fn
wzdrygnąć 89 (się) to flinch, shudder =wzdrygać
zaplatać 54 to braid, to weave =zapleść
za-|tłocz|-yć 14 to crowd, to cram full <tłoczyć #full
wy-|zyskać 99 to exploit; to make good use of <zyskać =wyzyskiwać #out
goł|-o-|ledź 176 black ice <lód ~CMP:compound #bare||ice
za-|budow|-ywać 140 to build on, to develop; to build in <zabudować =zabudować ~ASP:ipf
u-|czu|-l|-ić 47 to make sensitive, to cause an allergy <czuły =uczulać ~VRB:ić #make
Słowacz|-ka 1 Slovak (woman) <Słowak ~SFX:fem
po-|pieścić 453 to caress <pieścić =pieścić ~ASP:pf
nie-|prze-|tłumacz|-alny 0 untranslatable <przetłumaczyć ~ADJ:neg #not|across|translate|-able
ról|-ka 1 small part, bit part <rola ~DIM:fn
za-|pleść 273 to braid, to weave <pleść =pleść ~ASP:pf
po-|krzywdzić 50 to wrong, to treat unfairly (bookish) <krzywdzić #done
podwijać 27 to roll up, tuck up =podwinąć
po-|sil|-ać 27 (się) to have a bite, to refresh oneself <posilić =posilić ~ASP:ipf #||keep …ing
esperant|-ysta 42 Esperantist <esperanto ~INTL:ista
za-|brnąć 89 to get (too) deep into, to get stuck (in: w) <brnąć #to a place
za-|strajk|-ować 93 to go on strike <strajkować =strajkować #starting
za-|skarż|-ać 54 to appeal against, to challenge (in court) <zaskarżyć =zaskarżyć ~ASP:ipf #||keep …ing
Szkot|-ka 1 Scot (woman) <Szkot ~SFX:fem
arogant 44 arrogant man
od-|skak|-iwać 387 to jump aside, to jump back; to bounce off <odskoczyć =odskoczyć ~ASP:ipf
prze-|wij|-ak 16 baby-changing table <przewijać #||thing
dojadać 27 to finish eating =dojeść
ekran|-izować 287 to film (a book) <ekran =zekranizować ~VRB:ować
roz-|minąć 196 (się) to miss each other; to diverge <minąć =rozmijać #apart
u-|farb|-ować 65 to dye <farbować =farbować #done
wy-|dobrz|-eć 141 to get better, recover <dobry ~VRB:eć #to the end
natto 36 natto (fermented soya beans)
Afrykan|-ka 1 African (woman) <Afrykanin ~SFX:fem
kociątko 57 little kitten <kot
pod-|lat|-ywać 122 to fly up (to); to run up (to) (informal) <podlecieć =podlecieć ~ASP:ipf
wzdrygać 27 (się) to flinch, shudder =wzdrygnąć
nie-|solidny 0 unreliable, shoddy <solidny ~ADJ:neg
od-|cedzać 54 to strain, to drain (pasta) <odcedzić =odcedzić ~ASP:ipf
za-|sznur|-ować 65 to lace up <sznurować =sznurować ~ASP:pf
darow|-ywać 298 to give as a gift, to let (somebody) off <darować =darować ~ASP:ipf
o-|podatkow|-ywać 219 to tax, to impose a tax on <opodatkować =opodatkować ~ASP:ipf
rachować 111 to count, to reckon (old word)
na-|radz|-ić 267 (się) to confer, to talk a matter over <radzić =naradzać #(faded)
za-|chmurz|-yć 14 (się) to cloud over <chmura #(faded)||(verb)
imigrować 157 to immigrate
sto|krot|-ny 0 hundredfold <sto ~CMP:compound #hundred|times
wy-|sond|-ować 93 to probe, to sound out <sondować =sondować ~ASP:pf
o-|sol|-ony 45 salted <sól #||(adjective)
wy-|klin|-ać 27 to curse, to disown <wykląć =wykląć ~ASP:ipf #out|curse|(verb)
Portugal|-ka 1 Portuguese (woman) <Portugalia ~SFX:fem
zmierzchać 27 (się) to get dark, at dusk
przy-|syp|-ywać 122 to cover, to bury (with something loose) <przysypać =przysypać ~ASP:ipf
wy-|smażyć 180 to fry through; to cook up (a text, informal) <smażyć #to the end
od-|działać 119 to affect, to have an effect (on: na) <działać =oddziaływać
Bułgar|-ka 1 Bulgarian (woman) <Bułgar ~SFX:fem
wymeldowywać 122 (się) to check out =wymeldować
prze-|gapiać 27 to miss, to overlook <przegapić =przegapić ~ASP:ipf
po-|wróżyć 82 to tell someone’s fortune <wróżyć =wróżyć ~ASP:pf
prze-|budzać 27 to wake, to awaken <przebudzić =przebudzić ~ASP:ipf
przy-|rosnąć 458 to grow, to increase; to grow onto, to stick <rosnąć =przyrastać #onto
ob-|gryźć 715 to gnaw, bite (one’s nails) <gryźć =obgryzać #all around|bite
do-|jeść 561 to finish eating <jeść =dojadać #to the end
żądlić 1021 to sting =użądlić
wyświadczać 27 to do (somebody a favour) =wyświadczyć
dżonka 1 junk (a Chinese boat)
prze-|sol|-ić 304 to put too much salt in <solić #too much
u-|tuczyć 180 to fatten <tuczyć =tuczyć #done|fatten
otrząsać 27 (się) to shake off, recover (from: z) =otrząsnąć
zmorzyć 1011 to overcome (of sleep)
lapoń|-ski 11 Lappish, of Lapland <Laponia ~ADJ:ski
ze-|mleć 996 to grind (rare for zmielić) <mleć =mleć ~ASP:pf
o-|gradzać 54 to fence, to fence in <ogrodzić =ogrodzić ~ASP:ipf
Eston|-ka 1 Estonian (woman) <Estończyk ~SFX:fem
wy-|kolej|-ać 27 to derail (a train); (się) to go off the rails <wykoleić =wykoleić ~ASP:ipf #out|track|keep …ing
po-|łaskotać 341 to tickle <łaskotać =łaskotać #a little
roz-|pogodz|-ić 817 (się) to clear up (of the weather) <pogoda =rozpogadzać #starting||(verb)
ściszać 27 to turn down (the sound) =ściszyć
po-|grom|-ić 193 to crush, to rout (bookish) <gromić #(faded)
zaćmiewać 27 to eclipse, outshine <zaćmić =zaćmić
o-|dzie|-wać 27 to clothe, to dress (formal) <odziać =odziać ~ASP:ipf #around|dress|keep …ing
po-|piln|-ować 93 to keep an eye on for a while <pilnować #a while
mieść 690 to sweep (rare)
Gruzin|-ka 1 Georgian (woman) <Gruzin ~SFX:fem
skażać 54 to contaminate =skazić
przy-|kaz|-ywać 122 to instruct, to enjoin (bookish) <przykazać =przykazać ~ASP:ipf
Łotysz|-ka 1 Latvian (woman) <Łotysz ~SFX:fem
Ormian|-ka 1 Armenian (woman) <Ormianin ~SFX:fem
za-|gotow|-ywać 122 to bring to the boil <zagotować =zagotować ~ASP:ipf
kaszl|-ać 631 to cough (more often kaszleć) <kaszel #|(verb)
szczękać 27 to clatter, clank; to chatter (of teeth)
ankiet|-ować 287 to poll, to survey <ankieta ~VRB:ować
cedzić 294 to strain; to drawl
do-|skak|-iwać 387 to leap up (to), to reach with a jump <doskoczyć =doskoczyć ~ASP:ipf
do-|su|-nąć 196 to push up close; (się) to move closer <sunąć =dosuwać #up to
do-|suwać 27 to push up close; (się) to move closer <dosunąć =dosunąć ~ASP:ipf
esperan|-cki 11 Esperanto <esperanto ~ADJ:ski
głodn|-ieć 399 to get hungry <głodny =zgłodnieć ~VRB:eć #hungry
guzdrać 27 (się) to dawdle (informal)
Island|-ka 1 Icelander (woman) <Islandia ~SFX:fem
mebl|-ować 322 to furnish <mebel =umeblować ~VRB:ować
nadganiać 27 to catch up on =nadgonić
na-|my|-dl|-ić 433 to soap, to lather <mydlić =mydlić ~ASP:pf
niejednokrotny 0 repeated
ob-|wieszać 27 to hang (something) all round, to deck <obwiesić =obwiesić ~ASP:ipf
ob-|wodz|-ić 294 to lead round, to outline <wodzić #around
od-|holow|-ywać 122 to tow away <odholować =odholować ~ASP:ipf
pod-|pi|-ć 761 (sobie) to have a drop too much <pić #a little
pod-|syp|-ać 337 to sprinkle a little underneath, to add a little more <sypać =podsypywać #under
pod-|syp|-ywać 122 to sprinkle a little underneath, to add a little more <podsypać =podsypać ~ASP:ipf
po-|kraj|-ać 339 to cut up, to slice (less common than pokroić) <krajać #done
postrzec 455 to perceive =postrzegać
prywat|-yzować 322 to privatise <prywatny =sprywatyzować ~VRB:ować
prze-|czuć 155 to sense, have a hunch <czuć =przeczuwać #beforehand
prze-|kraj|-ać 339 to cut in two (less common than przekroić) <krajać #through
prze-|ocz|-ać 27 to overlook <przeoczyć =przeoczyć ~ASP:ipf #||keep …ing
przeważny 0 predominant
przeziębiać 27 (się) to catch a cold <przeziębić =przeziębić
rozpogadzać 27 (się) to clear up (of the weather) =rozpogodzić
rzezać 27 to cut, to carve (old word)
stęk|-nąć 89 to give a groan <stękać =stękać ~VRB:once #groan
ś-|ciec 252 to drip, to run down <ciec =ściekać
u-|kraj|-ać 339 to cut off a slice (less common than ukroić) <krajać #away
u-|trącać 27 to knock off; (informal) to scupper, to block <utrącić =utrącić ~ASP:ipf
w-|płat|-o-|mat 8 cash deposit machine <wpłata ~CMP:compound #in|pay||machine
wy-|kle|-ić 492 to line, to paper (with something stuck on) <kleić =wyklejać #done
wy-|klej|-ać 27 to line, to paper (with something stuck on) <wykleić =wykleić ~ASP:ipf #||keep …ing
wz-|bronić 351 to forbid (formal) <bronić =wzbraniać #(faded)
za-|czerp|-ywać 122 to scoop, to draw (water, breath) <zaczerpnąć =zaczerpnąć ~ASP:ipf
za-|miauczeć 302 to miaow, give a miaow <miauczeć =miauczeć ~ASP:pf
za-|mrugać 119 to blink <mrugać =mrugać #starting
za-|skrzypieć 484 to creak, squeak <skrzypieć =skrzypieć #starting
za-|świecać 27 to switch on (a light); (się) to light up, to come on <zaświecić =zaświecić ~ASP:ipf
za-|zięb|-iać 27 (się) to catch a cold =zaziębić #starting|cold
za-|zięb|-ić 241 (się) to catch a cold =zaziębiać #starting|cold|(verb)
za-|zięb|-ienie 3 a cold <zaziębić ~NOM:vn
`,
families: `
trzeci 56
czwarty 63
piąty 63
szósty 77
siódmy 0
ósmy 1027
dziewiąty 63
dziesiąty 63
jedenasty 77
dwunasty 77
piętnasty 77
dwudziesty 77
pięćdziesiąty 63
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
artysta 42
dentysta 42
okulista 42
gitarzysta 42
pianista 42
rowerzysta 42
motocyklista 42
programista 42
specjalista 42
recepcjonista 42
hazardzista 42
służbista 42
optymista 42
egoista 42
optymizm 4
egoizm 4
alkoholizm 4
rasizm 4
organizm 4
patriotyzm 4
komunizm 4
fizyka 22
fizyk 17
polityka 22
polityk 17
muzyk 17
informatyka 22
informatyk 17
historyk 17
elektryk 17
mechanik 17
technika 22
fabryka 22
praktyka 22
krytyka 22
psychologia 2
psycholog 356
biolog 1028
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
luty 1029
kwiecień 1030
czerwiec 143
lipiec 143
sierpień 271
wrzesień 427
październik 16
listopad 428
grudzień 1031
wigilia 2
opłatek 19
kolęda 34
pasterka 1
choinka 1
sylwester 414
żyletka 1
adidasy 75
ksero 1032
król 97
krawat 336
indyk 60
finka 1
japonki 125
węgierka 1
kajzerka 1
sylwetka 1
mecenas 53
judasz 359
pomidor 51
kalafior 51
szlafrok 16
wihajster 189
rynek 23
ratusz 59
burmistrz 97
kantor 26
dywan 4
parasol 137
szlachta 20
żegnać 7
obcas 64
warsztat 8
sztuka 22
ogórek 19
kanapka 1
lunatyk 17
karawan 4
paragon 4
prezerwatywa 5
lektura 28
dres 4
pasta 234
data 20
transparent 8
magazyn 4
recepta 20
angina 5
baton 1033
kran 4
hazard 30
konfident 44
kamera 28
smoking 13
fart 483
but 149
post 88
wyjście 32
wejście 32
przejście 32
podejście 32
wschód 69
zachód 69
przychód 69
dochód 69
schody 75
obchody 75
chodnik 16
przechodzień 1034
pochodzenie 3
wyjazd 132
przyjazd 132
odjazd 132
dojazd 132
przejazd 132
zjazd 132
wjazd 132
objazd 132
najazd 132
pojazd 132
jazda 404
zajazd 132
podjazd 132
wniosek 23
donos 4
przenośnia 31
przenośny 0
nosze 1035
podpis 4
opis 4
przepis 4
zapis 4
napis 4
wpis 4
spis 4
pismo 495
pisarz 35
pisemny 0
rękopis 4
czasopismo 495
popis 4
zadanie 3
zdanie 3
wydanie 3
podanie 3
dodatek 23
wydatek 23
sprzedaż 72
dane 1036
sprzedawca 43
nadawca 43
podatek 23
wydawca 43
przydatny 6
układ 30
wykład 30
przekład 30
zakład 30
skład 30
rozkład 30
wkład 30
przykład 30
wykładowca 43
zakładka 1
okładka 1
odpowiedź 176
opowiadanie 3
rozmowa 95
zamówienie 3
wymowa 95
umowa 95
wypowiedź 176
zapowiedź 176
mowa 95
zmowa 95
wymówka 1
wybory 75
zbiór 74
odbiór 74
ubranie 3
przebranie 3
odbiorca 43
zebranie 3
powstanie 3
postój 496
stan 4
stanowisko 61
rozstanie 3
odkrycie 32
pokrywka 1
kryjówka 1
napój 94
picie 32
pijany 0
pijak 17
napiwek 23
przeżycie 32
żywy 40
żywność 9
użytkownik 17
odbicie 32
rozbitek 76
zabójca 43
boisko 61
przebój 94
podbój 94
nabój 496
wybój 94
dowód 69
przewód 69
przewodnik 17
bezprzewodowy 0
rozwód 69
zawód 69
powód 69
powodzenie 3
wprowadzenie 3
przeprowadzka 1
zawody 75
zawodnik 17
wojewoda 497
województwo 15
myśl 1037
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
poseł 1038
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
ściąga 49
czytanie 3
czytelnik 17
czytelnia 31
czytelny 6
nieczytelny 0
robota 374
robotnik 17
zarobki 330
wyrób 213
przeróbka 1
podróbka 1
wygląd 30
przegląd 30
przeglądarka 1
pogląd 30
światopogląd 30
wgląd 30
zakupy 75
wykup 4
kupiec 124
przekupny 0
okup 4
uczeń 1039
nauka 22
naukowiec 124
uczelnia 31
nauczka 1
mydło 113
zmywarka 1
myjnia 31
umywalka 1
mycie 32
przesiadka 1
osiedle 331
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
przedstawiciel 116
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
następca 43
wstęp 4
przystępny 6
zastępca 43
postęp 4
ustępstwo 15
odstęp 4
dostęp 4
dostępny 6
podstęp 4
podstępny 6
przestępca 43
przestępstwo 15
przestępny 0
bieg 13
przebieg 13
zbieg 13
zabieg 13
obieg 13
ubiegły 48
biegacz 35
biegły 145
biegun 64
biegunka 1
rzut 8
rzutnik 16
wyrzut 8
odrzutowiec 143
zarzut 8
narzuta 20
przerzutka 1
rozrzutny 6
zrzutka 1
wypadek 23
przypadek 19
przypadkowy 0
spadek 23
upadek 23
wpadka 1
napad 30
odpady 75
opady 75
spadochron 4
powrót 243
zwrot 8
zwrotka 1
zwrotnik 16
odwrót 243
odwrotny 0
przewrót 243
wywrotka 1
zawrót 243
obrót 243
przelew 4
wylew 4
zalew 4
zlew 4
dolewka 1
nalewka 1
polewa 5
ulewa 5
lejek 19
utrzymanie 3
zajęcie 32
przyjęcie 32
przyjemny 6
przyjemność 9
wyjątek 23
pojęcie 32
pojemnik 16
ujemny 0
wynajem 432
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
ułamek 19
odłamek 19
przełom 4
załamanie 3
włamanie 3
włamywacz 35
odcinek 19
wycinek 19
przecinek 19
cięcie 32
związek 23
rozwiązanie 3
obowiązek 23
obowiązkowy 0
więzień 1040
więzienie 3
więź 176
wiązanka 1
połączenie 3
włącznik 16
załącznik 16
łącznik 16
łącze 92
podział 37
oddział 37
wydział 37
rozdział 37
przedział 37
przydział 37
udział 37
dział 37
działka 1
dzielnica 24
zmiana 5
zmienny 6
zamiana 5
zamiennik 16
wymiana 5
odmiana 5
przemiana 5
waga 49
uwaga 49
odwaga 49
odważny 6
przewaga 49
powaga 49
poważny 6
równowaga 49
znany 0
nieznany 0
znajomy 0
znajomość 9
uznanie 3
wyznanie 3
zeznanie 3
znawca 43
znak 13
znaczenie 3
przeznaczenie 3
znaczek 19
odznaka 22
oznaka 22
jednoznaczny 0
wspomnienie 3
upominek 23
niezapomniany 0
pomnik 16
pamięć 9
pamiątka 1
pamiętnik 16
prawy 40
prawo 15
prawda 34
prawnik 17
poprawny 6
sprawny 6
poprawka 1
naprawa 5
sprawa 5
sprawca 43
wyprawa 5
przyprawa 5
odprawa 1041
uprawa 5
oprawa 5
przeprawa 5
rozprawa 5
wprawa 5
ród 69
odrodzenie 3
rodzice 1042
rodzina 5
rodzinny 0
rodzeństwo 15
rodzaj 62
naród 69
narodowy 0
przyroda 105
uroda 34
poród 69
rodak 17
gra 314
gracz 35
nagranie 3
wygrana 144
rozgrywka 1
dogrywka 1
początek 23
początkowy 0
początkujący 21
klej 62
naklejka 1
sklejka 1
klejący 21
kleisty 77
napięcie 32
zapięcie 32
spięcie 32
spinacz 59
spinka 1
wspinaczka 1
napięty 63
rozpiętość 9
opona 5
przepona 5
nasyp 4
wysypka 1
wysypisko 61
zsyp 4
posypka 1
zaspa 5
posunięcie 32
przesunięcie 32
zasuwa 5
suwak 16
osuwisko 61
krój 94
przekrój 94
krawiec 124
krawcowa 144
skraj 62
krajowy 0
krajobraz 4
kraina 5
skrawek 19
zakręt 8
skręt 8
wykręt 8
przekręt 8
wkręt 149
nakrętka 1
kręty 63
krętacz 35
kręcony 45
zakręcony 45
nawyk 13
odwyk 13
przyzwyczajenie 3
zwyczaj 62
obyczaj 62
zwyczajny 6
nadzwyczajny 0
zwykły 145
niezwykły 48
domek 23
domowy 0
domownik 17
bezdomny 0
domator 29
rączka 1
ręczny 0
ręcznik 16
rękaw 64
rękawiczka 1
nóżka 1
nożny 0
nogawka 1
głowa 95
główka 1
główny 6
łamigłówka 1
kawiarnia 31
kawka 1
kawowy 0
kawiarka 1
księga 462
książeczka 1
księgarnia 305
księgowy 0
księgowość 9
lód 69
lody 75
lodowisko 61
lodowaty 63
lodowiec 143
lodziarnia 31
wódka 1
wodny 0
wodnisty 77
podwodny 0
wodospad 30
piekarz 35
piekarnia 31
piekarnik 16
pieczywo 15
pieczony 45
lek 13
lekarstwo 15
młodość 9
młodzież 72
młodziutki 11
starość 9
starzec 1043
staruszek 76
czysty 107
czystość 9
nieczysty 77
biel 251
białawy 0
białko 57
ziemia 1044
ziemniak 174
ziemski 11
podziemny 0
cudzoziemiec 124
słońce 67
słoneczko 57
słoneczny 6
słonecznik 16
pracownik 17
pracownia 31
pracowity 117
pracodawca 43
bezrobotny 0
gotowanie 3
gotowany 0
gotówka 1
Polka 1
polszczyzna 112
kwiaciarnia 31
cukiernia 31
sypialnia 31
jadalnia 31
pralnia 31
poczekalnia 31
przebieralnia 31
wypożyczalnia 31
kopalnia 305
lotnisko 61
kąpielisko 61
targowisko 61
ognisko 61
schronisko 61
środowisko 61
psisko 61
kocisko 61
chłopisko 1045
domisko 61
psina 5
pralka 1
drukarka 1
ładowarka 1
koparka 1
suszarka 1
wyszukiwarka 1
odkurzacz 59
otwieracz 59
zapalniczka 1
budzik 16
czajnik 16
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
właściciel 116
kierowniczka 1
sprzedawczyni 212
koleżanka 1
przyjaciółka 1
królowa 144
Amerykanin 209
Amerykanka 1
Warszawiak 17
Krakowianin 151
Niemiec 124
mieszkaniec 233
Europejczyk 17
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
kotek 110
piesek 110
stolik 16
kluczyk 16
kwiatek 19
okienko 57
piwko 57
kartka 1
łyżeczka 1
serduszko 57
jabłuszko 57
oczko 57
myszka 1
Janek 76
Gosia 210
Kuba 1046
Bartek 76
Ola 396
Basia 210
Zosia 210
Wojtek 76
Ania 436
mamusia 210
tatuś 1047
pomidorowa 208
ogórkowa 208
grzybowa 208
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
brodaty 63
skrzydlaty 63
piaszczysty 77
mglisty 107
górzysty 107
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
zamknięty 63
otwarty 63
smażony 45
zepsuty 63
listonosz 35
śrubokręt 336
korkociąg 13
gwiazdozbiór 74
językoznawca 43
krwiodawca 43
Wielkanoc 72
wszechświat 1048
popołudnie 67
przedpołudnie 67
przedwojenny 0
powojenny 0
przedszkole 331
przedpokój 449
przedmieście 32
podziemie 67
podręcznik 16
zagranica 24
zagraniczny 0
Pomorze 92
współpraca 24
współlokator 29
pradziadek 76
prawnuk 187
arcydzieło 394
nadwaga 49
nadgodziny 84
przeciwbólowy 0
mianownik 16
dopełniacz 59
celownik 16
biernik 16
narzędnik 16
miejscownik 16
wołacz 59
rzeczownik 16
czasownik 16
przymiotnik 16
przysłówek 19
zaimek 19
przyimek 19
przedrostek 19
przyrostek 19
podmiot 8
przedmiot 8
taki 11
niektóry 164
nijaki 11
wszelki 11
wszechstronny 6
wszechmogący 21
powszechny 6
powszedni 289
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
śpioch 97
leniuch 97
łasuch 1049
maluch 222
kłamczuch 97
pieszczoch 97
grubas 53
brudas 53
mądrala 2
gaduła 114
cwaniak 17
dzieciak 1050
biedak 17
nudziarz 35
szczęściarz 35
pechowiec 124
prośba 1051
groźba 1052
służba 5
liczba 5
wróżba 5
rzeźba 5
modlitwa 5
bitwa 248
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
dziczyzna 112
angielszczyzna 112
ojczyzna 112
drożyzna 112
starzyzna 112
bielizna 112
równina 5
nizina 5
kocię 127
kociak 60
szczeniak 60
kurczę 127
kurczak 60
kaczątko 57
lwiątko 57
słoniątko 57
niedźwiadek 110
pisklę 127
zwierzę 127
niemowlę 127
psi 56
koci 56
ptasi 56
wilczy 21
lwi 56
krowi 56
kozi 56
kurzy 21
rybi 56
lisi 56
koński 11
żółwi 56
boży 21
żartować 288
nocować 46
planować 12
kopiować 12
telefonować 46
parkować 46
głodować 188
skanować 12
lajkować 111
królować 188
panować 46
całować 12
żałować 106
darować 87
realizować 12
krzyknąć 89
kichnąć 83
mrugnąć 83
machnąć 83
kliknąć 83
kopnąć 90
stuknąć 90
ziewnąć 83
dmuchnąć 83
szepnąć 89
dotknąć 90
trzasnąć 1053
zerknąć 83
błysnąć 239
bywać 25
miewać 27
jadać 123
sypiać 25
pijać 1054
czytywać 122
widywać 140
chadzać 27
siadywać 122
wieszać 7
powiesić 98
sadzać 486
poić 1055
topić 159
gasić 224
mrozić 1056
uśpić 39
gubić 159
dorosły 479
zmarły 48
przyszły 48
zeszły 48
były 48
dojrzały 128
zgniły 48
zardzewiały 48
ocalały 48
trwały 128
upadły 48
doskonały 128
dwuletni 56
pięcioletni 56
jednorazowy 0
dwujęzyczny 0
dwupokojowy 0
pięciogwiazdkowy 0
pierwszorzędny 0
trójkąt 149
dwukropek 19
półwysep 1057
południe 67
północ 72
stulecie 67
tysiąclecie 67
stokrotka 1
stonoga 232
golibroda 497
dusigrosz 35
wiercipięta 20
włóczykij 101
obieżyświat 282
pędziwiatr 126
pasikonik 60
zawalidroga 232
czyścibut 44
mąciwoda 105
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
apelować bankrutować bazować bać biec biegać bieleć biwakować blefować boleć braknąć brnąć brzmieć buchać być błyskać błyszczeć błądzić błąkać
chichotać chodzić chorować chrapać chudnąć chybiać cichnąć ciec ciemnieć ciążyć czerwienieć czołgać czuwać dbać delektować dobiec dobiegać dobrnąć
dodzwonić dojechać dojeżdżać dojrzewać dojrzeć dojść dokuczać dokuczyć dolatywać dolecieć dolegać domagać domyślić dopomóc dopłynąć dopływać dorastać
dorównywać doskakiwać doskoczyć dotyczyć dowiadywać dowiedzieć dozwalać drgać drgnąć drwić drzemać drżeć działać dziękować dzwonić dążyć
eksperymentować eksplodować emigrować ewoluować fantazjować flirtować funkcjonować gapić gasnąć ginąć gnić gospodarować graniczyć gratulować grozić
grzeszyć grzmieć guzdrać głodnieć hałasować igrać imigrować imponować imprezować ingerować interweniować istnieć iść jawić jechać jeździć jąkać jęczeć
jęknąć kandydować kapać kaszlać kaszleć kazać kibicować kichać klaskać klęczeć klękać klęknąć konać konkurować korespondować korzystać kpić krakać
kroczyć krzyczeć krążyć kuleć kursować kwitnąć kłaniać kłapać latać lecieć leźć leżeć lądować lękać maleć marudzić marznąć mawiać mdleć merdać
miauczeć mieszkać migotać migrować milczeć mknąć modlić mrugać musieć myśleć myślić móc młodnieć naczekać nadbiec nadbiegać nadchodzić nadejść
nadjechać nadjeżdżać nadpłynąć nadpływać nadążać nadążyć najadać najść nakrzyczeć nalegać należeć namyślać namyślić napłynąć napływać naradzać
naradzić narzekać nastawać nastać nastąpić następować natrafiać natrafić nawykać nawyknąć naśmiewać niknąć nurkować obawiać obejść obfitować ocaleć
odbiec odbiegać odchodzić oddychać oddziałać oddziaływać oddzwaniać oddzwonić odejść odetchnąć odezwać odjechać odjeżdżać odlatywać odlecieć odpadać
odpoczywać odpowiadać odpowiedzieć odpłynąć odpływać odrzec odskakiwać odskoczyć odwykać odwyknąć odzywać odżywać odżyć opiekować opustoszeć osiadać
osiąść oszaleć osłabnąć owocować oślepnąć ożywać ożyć pachnieć padać panikować patrzeć patrzyć paść piszczeć piąć plotkować plunąć pluć pobiec
pobiegać pobyć pochodzić poczekać poczerwienieć podbiec podbiegać podchodzić podejść podjechać podjeżdżać podlatywać podlecieć podlegać podlizać
podlizywać podobać podpadać podpłynąć podpływać podróżować podskakiwać podskoczyć podziękować podążać podążyć pogadać pogratulować pograć pojawiać
pojawić pojechać pojeździć polec polecieć polegać polować pomachać pomagać pomarzyć pomodlić pomóc popadać popatrzeć popatrzyć popisywać popracować
popłacać popłakać popłynąć popływać porozmawiać porozumiewać porozumieć posiedzieć poskarżyć poskutkować pospacerować pospać postarać postarzeć
postąpić postępować posługiwać posłużyć potknąć potrwać powiać powiewać powracać powrócić powróżyć powstawać powstać powędrować pozbywać pozbyć
pozostawać pozostać pozwalać pozwolić pościć poślizgnąć pośmiać pracować promieniować przechadzać przechodzić przeciekać przeciwdziałać przeczyć
przedostawać przedostać przejść przemawiać przemijać przeminąć przemknąć przemówić przepadać przepaść przesiadać przesiąść przestać przeszkadzać
przeszkodzić przewodniczyć przybiec przybiegać przybywać przybyć przychodzić przydarzać przydarzyć przyglądać przyjaźnić przyjechać przyjeżdżać
przyjrzeć przyjść przylatywać przylecieć przynależeć przypadać przypatrywać przypatrzyć przypaść przypłynąć przypływać przyrastać przysnąć przystanąć
przystawać przystać przystąpić przystępować przysłuchiwać przysługiwać przysłużyć przytrafiać przytrafić przytyć przywykać przywyknąć puchnąć pukać
pustoszeć pyskować pójść pękać płakać płonąć płynąć pływać rdzewieć reagować rezydować rezygnować rosnąć rozbiec rozbiegać rozchodzić rozejrzeć
rozejść rozglądać rozglądnąć rozkazać rozkazywać rozkwitać rozmawiać rozmijać rozminąć rozmyślać rozpaczać rozpadać rozpływać rozstawać rozstać
rozumować runąć ryczeć rywalizować ryzykować rzygać ręczyć schnąć schodzić schudnąć siadać siedzieć sikać siwieć siąść sięgać sięgnąć skakać skinąć
skoczyć skorzystać skrzypieć skutkować skłamać spacerować spadać spać spaść splunąć spoczywać spocząć spodobać spoglądać spojrzeć sprostać sprzeciwiać
sprzeciwić sprzeczać sprzyjać spóźniać spłonąć spłynąć spływać srać stanąć starać starczać starczyć startować starzeć stawać stać stchórzyć stopnieć
strajkować strzykać stygnąć stąpać stąpić stękać stęknąć swędzieć szaleć szczekać szczękać szkodzić szumieć słabnąć służyć słynąć tchórzyć tkwić tonąć
topnieć towarzyszyć troszczyć trudnić trwać tweetować twierdzić tyć tęsknić uchodzić ucichnąć uciec uciekać uczestniczyć ufać ujść ukłonić ulatywać
ulec ulecieć ulegać ulżyć umierać umieć umknąć umrzeć umykać upadać upaść upierać uporać uprzeć upłynąć upływać usiedzieć usiąść usiłować usnąć
ustawać ustać utknąć utonąć utyć uwierać uwierzyć uśmiechać użalać wagarować walczyć warczeć wariować warknąć wałęsać wbiec wbiegać wchodzić wejść
westchnąć wiać widnieć wierzyć wisieć wiwatować więdnąć wjechać wjeżdżać wkraczać wkradać wkraść wkroczyć wkupić wkupywać wlatywać wlecieć wleźć
wojować woleć wpadać wpłynąć wpływać wrzasnąć wrzeszczeć wrzeć wschodzić wsiadać wsiąść wskakiwać wskoczyć współczuć współpracować wstawać wstać
wstąpić wstępować wybiec wybiegać wybrnąć wybrzydzać wybuchać wybuchnąć wychodzić wyciec wyciekać wydarzać wydobrzeć wyemigrować wygasać wygasnąć
wygłupiać wygłupić wyjechać wyjrzeć wyjść wyknąć wykraczać wylecieć wyleźć wylądować wymierać wymiotować wymrzeć wynikać wyniknąć wypadać wypaść
wypłynąć wypływać wyrastać wysiadać wysiąść wyskakiwać wyskoczyć wystarczać wystarczyć wystartować wystąpić występować wysypiać wytrwać wyzdrowieć wyć
wyłazić wzbierać wzdychać wzejść wzlecieć wzrastać wzrosnąć wątpić wędkować wędrować włazić zaapelować zabiegać zaboleć zabraknąć zabrnąć zabrzmieć
zabłysnąć zabłądzić zachichotać zachodzić zachorować zaczekać zadośćuczynić zadrwić zadrżeć zadziałać zadzwonić zaginąć zaglądać zagrażać zagrzmieć
zagłosować zaimponować zaistnieć zajrzeć zajść zakochiwać zakpić zakwitać zależeć zamachnąć zamiauczeć zamilknąć zamrugać zanikać zaniknąć zanurkować
zaopiekować zaowocować zapadać zapanować zapobiec zapobiegać zaprzyjaźniać zapukać zapłonąć zaradzić zardzewieć zareagować zaryzykować zasiadać
zasiąść zaskrzypieć zasnąć zastrajkować zasypiać zaszczekać zaszkodzić zasługiwać zatelefonować zatroszczyć zatweetować zaufać zawahać zawyć zaśmiać
zażartować zbiec zbiegać zdechnąć zdołać zdrowieć zdrzemnąć zdychać zdzwonić zdążać zdążyć zejść zelżeć zemdleć zemrzeć zerkać zeskakiwać zeskoczyć
zestarzeć zezwalać zezwolić zgadzać zgasnąć zginąć zgnić zgrzeszyć zgłodnieć ziewać zjawiać zlecieć zmaleć zmartwychwstać zmierzchać znikać zniknąć
zostawać zostać zrzec zrzekać zrzędzić zsiadać zwariować zwisać zwyknąć zżywać ćwierkać łazić łysieć ściec ściekać ślepnąć ślizgać śmiać śmierdzieć
świecić żalić żebrać żeglować życzyć żyć żółknąć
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
krzyw|-o crookedly, askew <krzywy ~ADV:o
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
nad-|z-|wycz|-aj|-n|-ie extraordinarily <nadzwyczajny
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
płytk|-o not deep, shallow <płytki ~ADV:o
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
s-|kraj|-n|-ie extremely <skrajny ~ADV:o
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
sprawniej =com sprawnie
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
strom|-o steeply <stromy ~ADV:o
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
tłoczno (it’s) crowded <tłum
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
zimniej =com zimno
znacz|-ąc|-o significantly, considerably <znaczący ~ADV:o #mean
znaj|-om|-o familiarly <znajomy ~ADV:o
znakomic|-ie superbly, excellently <znakomity ~ADV:o
z-|ni-|kąd from nowhere #from|no|where
znowu again, once more <nowy
znów again, once more <znowu
zrozumia|-l|-e clearly, understandably <zrozumiały ~ADV:o
zwięźle concisely <zwięzły
zwycię|-sk|-o victoriously <zwycięski ~ADV:o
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

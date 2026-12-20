import { LocalizedText } from '../types';

export interface BioSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface MentorArticle {
  id: string;
  title: LocalizedText;
  publication: string;
  year: string;
  summary: LocalizedText;
  content: LocalizedText;
  externalUrl?: string;
}

export interface MentorPoem {
  id: string;
  title: LocalizedText;
  year: string;
  text: LocalizedText;
}

export interface MentorMemoir {
  id: string;
  title: LocalizedText;
  source: LocalizedText;
  content: LocalizedText;
}

export interface MentorPortalContent {
  bioSections: BioSection[];
  articles: MentorArticle[];
  poems: MentorPoem[];
  memoirs: MentorMemoir[];
  wiseQuotes: LocalizedText[];
}

export const MENTOR_PORTAL_DATA: Record<string, MentorPortalContent> = {
  avloniy: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Abdulla Avloniy 1878-yil 12-iyulda Toshkentning Mergancha mahallasida to‘quvchi Miravlon aka oilasida tug‘ilgan. Yoshligidan O‘qchidagi eski maktabda, so‘ngra madrasada tahsil olgan. Oilaviy sharoiti tufayli yoshlikdan duradgorlik va g‘isht terish kabi mehnatlar bilan shug‘ullanib, halol mehnat qadrini chuqur anglagan.',
          uz_cyr:
            'Абдулла Авлоний 1878 йил 12 июлда Тошкентнинг Мерганча маҳалласида тўқувчи Миравлон ака оиласида туғилган. Ёшлигидан Ўқчидаги эски мактабда, сўнгра мадрасада таҳсил олган. Оилавий шароити туфайли ёшликдан дурадгорлик ва ғишт териш каби меҳнатлар билан шуғулланиб, ҳалол меҳнат қадрини чуқур англаган.',
        },
      },
      {
        heading: { uz_lat: 'Ma’rifiy va pedagogik faoliyati', uz_cyr: 'Маърифий ва педагогик фаолияти' },
        body: {
          uz_lat:
            '1904-yilda Toshkentda jadid maktabini ochib, «Birinchi muallim», «Ikkinchi muallim», «Turkiy guliston yoxud axloq» darsliklarini yozgan. «Shuhrat» gazetasiga asos solgan, «Turon» teatr truppasini tuzib, milliy sahna va matbuot rivojiga ulkan hissa qo‘shgan.',
          uz_cyr:
            '1904 йилда Тошкентда жадид мактабини очиб, «Биринчи муаллим», «Иккинчи муаллим», «Туркий гулистон ёхуд ахлоқ» дарсликларини ёзган. «Шуҳрат» газетасига асос солган, «Турон» театр труппасини тузиб, миллий саҳна ва матбуот ривожига улкан ҳисса қўшган.',
        },
      },
    ],
    articles: [
      {
        id: 'av-art-1',
        title: { uz_lat: 'Tarbiya biz uchun yo hayot – yo mamot', uz_cyr: 'Тарбия биз учун ё ҳаёт – ё мамот' },
        publication: 'Turkiy guliston / Matbuot',
        year: '1913',
        summary: {
          uz_lat: 'Millat kelajagi va jamiyat taraqqiyotida zamonaviy tarbiyaning hal qiluvchi o‘rni haqidagi maqola.',
          uz_cyr: 'Миллат келажаги ва жамият тараққиётида замонавий тарбиянинг ҳал қилувчи ўрни ҳақидаги мақола.',
        },
        content: {
          uz_lat:
            'Alhosil, tarbiya bizlar uchun yo hayot – yo mamot, yo najot – yo halokat, yo saodat – yo falokat masalasidir. Har bir xalqning taraqqiyoti maktab va muallimning tarbiya usuliga bog‘liqdir. Bolani yoshlikdan badan, fikr va axloq jihatidan tarbiyalash ota-ona va ustozning eng muqaddas burchidir.',
          uz_cyr:
            'Алҳосил, тарбия бизлар учун ё ҳаёт – ё мамот, ё нажот – ё ҳалокат, ё саодат – ё фалокат масаласидир. Ҳар бир халқнинг тараққиёти мактаб ва муаллимнинг тарбия усулига боғлиқдир. Болани ёшликдан бадан, фикр ва ахлоқ жиҳатидан тарбиялаш ота-она ва устознинг энг муқаддас бурчидир.',
        },
      },
      {
        id: 'av-art-2',
        title: { uz_lat: 'Maorif va maktab islohoti haqida', uz_cyr: 'Маориф ва мактаб ислоҳоти ҳақида' },
        publication: 'Shuhrat gazetasi',
        year: '1907',
        summary: {
          uz_lat: 'Yangi usul maktablarida o‘quv dasturlarini yangilash va dunyoviy fanlarni o‘qitish zarurati.',
          uz_cyr: 'Янги усул мактабларида ўқув дастурларини янгилаш ва дунёвий фанларни ўқитиш зарурати.',
        },
        content: {
          uz_lat:
            'Zamon o‘zgarmoqda, ilm-fan tez rivojlanmoqda. Eski usuldagi quruq yodlash bilan bolalarimizni zamonga tayyorlay olmaymiz. Maktablarimizda hisob, jug‘rofiya, tarix va ona tilini tushunib o‘qitish lozim.',
          uz_cyr:
            'Замон ўзгармоқда, илм-фан тез ривожланмоқда. Эски усулдаги қуруқ ёдлаш билан болаларимизни замонга тайёрлай олмаймиз. Мактабларимизда ҳисоб, жуғрофия, тарих ва она тилини тушуниб ўқитиш лозим.',
        },
      },
    ],
    poems: [
      {
        id: 'av-poem-1',
        title: { uz_lat: 'Maktab', uz_cyr: 'Мактаб' },
        year: '1912',
        text: {
          uz_lat:
            'Maktab duru gavhar sochar,\nIlmu ma’rifat eshigin ochar.\nJaholatdan qochib har kim,\nMaktabga kelsa, baxt topar.\n\nEy o‘g‘il-qiz, ilm o‘rgan,\nG‘aflat uyqusidan uyg‘on!',
          uz_cyr:
            'Мактаб дуру гавҳар сочар,\nИлму маърифат эшигин очар.\nЖаҳолатдан қочиб ҳар ким,\nМактабга келса, бахт топар.\n\nЭй ўғил-қиз, илм ўрган,\nҒафлат уйқусидан уйғон!',
        },
      },
      {
        id: 'av-poem-2',
        title: { uz_lat: 'Vatan', uz_cyr: 'Ватан' },
        year: '1913',
        text: {
          uz_lat:
            'Har kimki tug‘ilib o‘sgan yerin,\nJondan aziz bilar, asrar sirin.\nVatan sevgisi — iymon belgisi,\nXizmat qil unga, bo‘l fidoyisi.',
          uz_cyr:
            'Ҳар кимки туғилиб ўсган ерин,\nЖондан азиз билар, асрар сирин.\nВатан севгиси — иймон белгиси,\nХизмат қил унга, бўл фидойиси.',
        },
      },
    ],
    memoirs: [
      {
        id: 'av-mem-1',
        title: { uz_lat: '«Turon» va jadid maktabi xotiralari', uz_cyr: '«Турон» ва жадид мактаби хотиралари' },
        source: { uz_lat: 'Zamondoshlari esdaliklaridan', uz_cyr: 'Замондошлари эсдаликларидан' },
        content: {
          uz_lat:
            'Shogirdlarining xotirlashicha, Abdulla Avloniy darsga kirganda bolalar ko‘zida quvonch porlar edi. U hech qachon tayoq yoki qo‘rqitish bilan emas, balki mehr, latifa va jonli misollar bilan tushuntirar, kambag‘al bolalarga o‘z hisobidan daftar va kitob ulashar edi.',
          uz_cyr:
            'Шогирдларининг хотирлашича, Абдулла Авлоний дарсга кирганда болалар кўзида қувонч порлар эди. У ҳеч қачон таёқ ёки қўрқитиш билан эмас, балки меҳр, латифа ва жонли мисоллар билан тушунтирар, камбағал болаларга ўз ҳисобидан дафтар ва китоб улашар эди.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Tarbiya biz uchun yo hayot – yo mamot, yo najot – yo halokat, yo saodat – yo falokat masalasidir.',
        uz_cyr: 'Тарбия биз учун ё ҳаёт – ё мамот, ё нажот – ё ҳалокат, ё саодат – ё фалокат масаласидир.',
      },
      {
        uz_lat: 'Ilm — insonning ma’naviy ko‘zi, jaholat esa qalbning qorong‘uligidir.',
        uz_cyr: 'Илм — инсоннинг маънавий кўзи, жаҳолат эса қалбнинг қоронғулигидир.',
      },
      {
        uz_lat: 'Yaxshi xulq — insonning eng qimmatli libosi va obro‘-e’tiboridir.',
        uz_cyr: 'Яхши хулқ — инсоннинг энг қимматли либоси ва обрў-эътиборидир.',
      },
    ],
  },

  fitrat: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Abdurauf Fitrat 1886-yilda Buxoroda ziyoli savdogar Abdurahimboy oilasida tug‘ilgan. Dastlab Buxorodagi Mir Arab madrasasida tahsil olgan. 1909–1913-yillarda Istanbulda o‘qib, jahon ilm-fani, falsafasi va zamonaviy pedagogikasi bilan chuqur tanishgan.',
          uz_cyr:
            'Абдурауф Фитрат 1886 йилда Бухорода зиёли савдогар Абдураҳимбой оиласида туғилган. Дастлаб Бухородаги Мир Араб мадрасасида таҳсил олган. 1909–1913 йилларда Истанбулда ўқиб, жаҳон илм-фани, фалсафаси ва замонавий педагогикаси билан чуқур танишган.',
        },
      },
      {
        heading: { uz_lat: 'Ilmiy va adabiy faoliyati', uz_cyr: 'Илмий ва адабий фаолияти' },
        body: {
          uz_lat:
            'Turkistonga qaytgach, Buxoro va Toshkentda ma’rifatparvarlik harakatini boshqargan. «Oila», «Rahbari najot», «Munozara» kabi asarlari bilan oilaviy tarbiya, aqliy kamolot va ijtimoiy islohotlarning nazariy asosini yaratgan. O‘zbek adabiyotshunosligi va tilshunosligida professor unvoniga sazovor bo‘lgan.',
          uz_cyr:
            'Туркистонга қайтгач, Бухоро ва Тошкентда маърифатпарварлик ҳаракатини бошқарган. «Оила», «Раҳбари нажот», «Мунозара» каби асарлари билан оилавий тарбия, ақлий камолот ва ижтимоий ислоҳотларнинг назарий асосини яратган. Ўзбек адабиётшунослиги ва тилшунослигида профессор унвонига сазовор бўлган.',
        },
      },
    ],
    articles: [
      {
        id: 'fit-art-1',
        title: { uz_lat: 'Tilimiz (Ona tili va ma’rifat)', uz_cyr: 'Тилимиз (Она тили ва маърифат)' },
        publication: 'Ishtirokiyun gazetasi',
        year: '1919',
        summary: {
          uz_lat: 'O‘zbek tilining boyligi, sofligi va uni ilmiy til darajasiga ko‘tarish masalalari.',
          uz_cyr: 'Ўзбек тилининг бойлиги, софлиги ва уни илмий тил даражасига кўтариш масалалари.',
        },
        content: {
          uz_lat:
            'Dunyoning eng boy, eng baxtsiz bir tili qaysi til? Bilasizmi? Turkiy tildir! Bizning tilimiz shunchalik boy bo‘la turib, o‘zimizning e’tiborsizligimiz sababli xor bo‘lmoqda. Ilm va maktab tilini ona tilimizda rivojlantirish barchamizning burchimizdir.',
          uz_cyr:
            'Дунёнинг энг бой, энг бахтсиз бир тили қайси тил? Биласизми? Туркий тилдир! Бизнинг тилимиз шунчалик бой бўла туриб, ўзимизнинг эътиборсизлигимиз сабабли хор бўлмоқда. Илм ва мактаб тилини она тилимизда ривожлантириш барчамизнинг бурчимиздир.',
        },
      },
      {
        id: 'fit-art-2',
        title: { uz_lat: 'Yopishmagan gajjaklar (Maktab va madaniyat)', uz_cyr: 'Ёпишмаган гажжаклар (Мактаб ва маданият)' },
        publication: 'Oyina / Matbuot',
        year: '1919',
        summary: {
          uz_lat: 'Milliy san’at, adabiyot va yoshlarni zamonaviy did bilan tarbiyalash haqida tanqidiy maqola.',
          uz_cyr: 'Миллий санъат, адабиёт ва ёшларни замонавий дид билан тарбиялаш ҳақида танқидий мақола.',
        },
        content: {
          uz_lat:
            'Har bir millatning adabiyoti va san’ati uning ruhiy ko‘zgusidir. Yoshlarga quruq so‘zlar emas, tirik, hayotiy va fikrni uyg‘otuvchi asarlar kerak.',
          uz_cyr:
            'Ҳар бир миллатнинг адабиёти ва санъати унинг руҳий кўзгусидир. Ёшларга қуруқ сўзлар эмас, тирик, ҳаётий ва фикрни уйғотувчи асарлар керак.',
        },
      },
    ],
    poems: [
      {
        id: 'fit-poem-1',
        title: { uz_lat: 'Mirrix yulduziga', uz_cyr: 'Миррих юлдузига' },
        year: '1920',
        text: {
          uz_lat:
            'Go‘zal yulduz, yerning eng qadrdon tug‘oni,\nNega bizdan qochib uzoqqa ketding?\nSening nuring aro izlab topaymi\nBu yurtning dardiga darmon bo‘lar yo‘l?',
          uz_cyr:
            'Гўзал юлдуз, ернинг энг қадрдон туғони,\nНега биздан қочиб узоққа кетдинг?\nСенинг нуринг аро излаб топайми\nБу юртнинг дардига дармон бўлар йўл?',
        },
      },
    ],
    memoirs: [
      {
        id: 'fit-mem-1',
        title: { uz_lat: 'Buxoro yoshlarining ustozi', uz_cyr: 'Бухоро ёшларининг устози' },
        source: { uz_lat: 'Sadriddin Ayniy va shogirdlari xotiralaridan', uz_cyr: 'Садриддин Айний ва шогирдлари хотираларидан' },
        content: {
          uz_lat:
            'Fitrat Istanbuldan qaytgach, Buxoroda ma’rifatparvar yoshlar atrofida to‘plandi. Uning «Munozara» va «Oila» kitoblari yoshlar orasida qo‘lma-qo‘l o‘qilib, yangi maktablar ochilishiga turtki berdi.',
          uz_cyr:
            'Фитрат Истанбулдан қайтгач, Бухорода маърифатпарвар ёшлар атрофида тўпланди. Унинг «Мунозара» ва «Оила» китоблари ёшлар орасида қўлма-қўл ўқилиб, янги мактаблар очилишига туртки берди.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Har bir millatning saodati va izzati, albatta, shu xalqning ichki intizomi va totuvligiga bog‘liqdir.',
        uz_cyr: 'Ҳар бир миллатнинг саодати ва иззати, албатта, шу халқнинг ички интизоми ва тотувлигига боғлиқдир.',
      },
      {
        uz_lat: 'Alloh bergan ne’matlarning eng buyugi AQLdir; uni ilm va tajriba bilan charxlash lozim.',
        uz_cyr: 'Аллоҳ берган неъматларнинг энг буюги АҚЛдир; уни илм ва тажриба билан чархлаш лозим.',
      },
      {
        uz_lat: 'Qiz bolalarni o‘qitmasdan turib, millatning kelajagini tarbiyalab bo‘lmaydi.',
        uz_cyr: 'Қиз болаларни ўқитмасдан туриб, миллатнинг келажагини тарбиялаб бўлмайди.',
      },
    ],
  },

  behbudiy: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Mahmudxo‘ja Behbudiy 1875-yil 19-yanvarda Samarqand yaqinidagi Baxshitepa qishlog‘ida ruhoniy oilasida tug‘ilgan. Samarqand va Buxoro madrasalarida tahsil olib, qozi va muftiy darajasigacha ko‘tarilgan. 1899–1900-yillarda Makka, Misr, Turkiya va Rossiya shaharlariga safar qilib, zamonaviy ta’lim va matbuot tizimini o‘rgangan.',
          uz_cyr:
            'Маҳмудхўжа Беҳбудий 1875 йил 19 январда Самарқанд яқинидаги Бахшитепа қишлоғида руҳоний оиласида туғилган. Самарқанд ва Бухоро мадрасаларида таҳсил олиб, қози ва муфтий даражасигача кўтарилган. 1899–1900 йилларда Макка, Миср, Туркия ва Россия шаҳарларига сафар қилиб, замонавий таълим ва матбуот тизимини ўрганган.',
        },
      },
      {
        heading: { uz_lat: 'Mehnat va ma’rifiy faoliyati', uz_cyr: 'Меҳнат ва маърифий фаолияти' },
        body: {
          uz_lat:
            'Turkiston jadidchiligining otasi sifatida Samarqandda yangi usul maktabi, «Behbudiya» kutubxonasi, «Samarqand» gazetasi va «Oyina» jurnaliga asos solgan. 1911-yilda ilk o‘zbek dramasi — «Padarkush»ni yozib, teatrni xalq tarbiyasining minbariga aylantirgan.',
          uz_cyr:
            'Туркистон жадидчилигининг отаси сифатида Самарқандда янги усул мактаби, «Беҳбудия» кутубхонаси, «Самарқанд» газетаси ва «Ойина» журналига асос солган. 1911 йилда илк ўзбек драмаси — «Падаркуш»ни ёзиб, театрни халқ тарбиясининг минбарига айлантирган.',
        },
      },
    ],
    articles: [
      {
        id: 'beh-art-1',
        title: { uz_lat: 'Ikki emas, to‘rt til lozim', uz_cyr: 'Икки эмас, тўрт тил лозим' },
        publication: 'Oyina jurnali, №1',
        year: '1913',
        summary: {
          uz_lat: 'Turkiston yoshlari zamonaviy taraqqiyot uchun o‘zbek, fors, rus va yevropa tillarini o‘rganishi shartligi haqidagi mashhur maqola.',
          uz_cyr: 'Туркистон ёшлари замонавий тараққиёт учун ўзбек, форс, рус ва европа тилларини ўрганиши шартлиги ҳақидаги машҳур мақола.',
        },
        content: {
          uz_lat:
            'Biz turkistonliklarga turkiy, forsiy, arabiy va rusiy hamda biror yevropa tilini bilmoq nihoyatda zarurdir. Tilsiz millat dunyo ilm-fanidan bexabar qolur. Yoshlarimizni faqat eski qoliplarda emas, zamonaviy tillar va dunyoviy ilmlar bilan qurollantiraylik.',
          uz_cyr:
            'Биз туркистонликларга туркий, форсий, арабий ва русий ҳамда бирор европа тилини билмоқ ниҳоятда зарурдир. Тилсиз миллат дунё илм-фанидан бехабар қолур. Ёшларимизни фақат эски қолипларда эмас, замонавий тиллар ва дунёвий илмлар билан қуроллантирайлик.',
        },
      },
      {
        id: 'beh-art-2',
        title: { uz_lat: 'Teatr nadir?', uz_cyr: 'Театр надир?' },
        publication: 'Oyina jurnali',
        year: '1914',
        summary: {
          uz_lat: 'Teatr va san’atning jamiyat axloqini tuzatishdagi tarbiyaviy ahamiyati haqida.',
          uz_cyr: 'Театр ва санъатнинг жамият ахлоқини тузатишдаги тарбиявий аҳамияти ҳақида.',
        },
        content: {
          uz_lat:
            'Teatr ibratxonadur, teatr va’zxonadur, teatr oyinadurki, unda xalq o‘z aybi va fazilatini ko‘rur. Jaholatdan qutulmoq uchun maktab bilan birga ma’rifiy teatr ham lozimdir.',
          uz_cyr:
            'Театр ибратхонадур, театр ваъзхонадур, театр ойинадурки, унда халқ ўз айби ва фазилатини кўрур. Жаҳолатдан қутулмоқ учун мактаб билан бирга маърифий театр ҳам лозимдир.',
        },
      },
    ],
    poems: [
      {
        id: 'beh-poem-1',
        title: { uz_lat: '«Padarkush»dan hikmatli misralar', uz_cyr: '«Падаркуш»дан ҳикматли мисралар' },
        year: '1911',
        text: {
          uz_lat:
            'Ilmsiz boylik — tuzoqdir boshga,\nTarbiyasiz farzand — dog‘dir yurakka.\nO‘qingiz, o‘qitingiz avlodni,\nMa’rifat qutqarar el-yurt, hayotni.',
          uz_cyr:
            'Илмсиз бойлик — тузоқдир бошга,\nТарбиясиз фарзанд — доғдир юракка.\nЎқингиз, ўқитингиз авлодни,\nМаърифат қутқарар эл-юрт, ҳаётни.',
        },
      },
    ],
    memoirs: [
      {
        id: 'beh-mem-1',
        title: { uz_lat: 'Vasiyatnoma (1919)', uz_cyr: 'Васиятнома (1919)' },
        source: { uz_lat: 'Samarqand tarixiy hujjatlaridan', uz_cyr: 'Самарқанд тарихий ҳужжатларидан' },
        content: {
          uz_lat:
            'Behbudiy 1919-yilda shahid bo‘lishidan avval shogirdlariga maktablar ochishni to‘xtatmaslik, yetim-yesirlarga g‘amxo‘rlik qilish va xalqni ilm-ma’rifat yo‘lida birlashtirishni vasiyat qilib qoldirgan.',
          uz_cyr:
            'Беҳбудий 1919 йилда шаҳид бўлишидан аввал шогирдларига мактаблар очишни тўхтатмаслик, етим-есирларга ғамхўрлик қилиш ва халқни илм-маърифат йўлида бирлаштиришни васият қилиб қолдирган.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Haq olinur, berilmas! Millatni ma’rifat va ilm qutqarur.',
        uz_cyr: 'Ҳақ олинур, берилмас! Миллатни маърифат ва илм қутқарур.',
      },
      {
        uz_lat: 'Dunyoda turmoq uchun dunyoviy fan va ilm lozimdur.',
        uz_cyr: 'Дунёда турмоқ учун дунёвий фан ва илм лозимдур.',
      },
      {
        uz_lat: 'Teatr — xalqni tarbiyalovchi ibratxonadir.',
        uz_cyr: 'Театр — халқни тарбияловчи ибратхонадир.',
      },
    ],
  },

  munavvarqori: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Munavvarqori Abdurashidxonov 1878-yilda Toshkentning Shayxontohur dahasida mudarris oilasida tug‘ilgan. Toshkentdagi Yunusxon madrasasi hamda Buxoro madrasalarida tahsil olgan.',
          uz_cyr:
            'Мунавварқори Абдурашидхонов 1878 йилда Тошкентнинг Шайхонтоҳур даҳасида мударрис оиласида туғилган. Тошкентдаги Юнусхон мадрасаси ҳамда Бухоро мадрасаларида таҳсил олган.',
        },
      },
      {
        heading: { uz_lat: 'Ta’lim islohotchiligi', uz_cyr: 'Таълим ислоҳотчилиги' },
        body: {
          uz_lat:
            '1901-yilda Toshkentda birinchi usuli savtiya maktabini ochgan. «Adibi avval», «Adibi soniy», «Odob-axloq kitobi», «Yer yuzi» kabi darsliklar yaratib, Toshkent va Turkiston maktablari uchun yagona o‘quv dasturi hamda muallimlar tayyorlash kurslarini yo‘lga qo‘ygan.',
          uz_cyr:
            '1901 йилда Тошкентда биринчи усули савтия мактабини очган. «Адиби аввал», «Адиби соний», «Одоб-ахлоқ китоби», «Ер юзи» каби дарсликлар яратиб, Тошкент ва Туркистон мактаблари учун ягона ўқув дастури ҳамда муаллимлар тайёрлаш курсларини йўлга қўйган.',
        },
      },
    ],
    articles: [
      {
        id: 'mun-art-1',
        title: { uz_lat: 'Bizni jaholat — jahl-u nodonlik xarob qildi', uz_cyr: 'Бизни жаҳолат — жаҳл-у нодонлик хароб қилди' },
        publication: 'Xurshid / Sadoyi Turkiston',
        year: '1906',
        summary: {
          uz_lat: 'Yangi usul maktablarini ko‘paytirish va ilmga beparvolikdan qutulish haqidagi maqola.',
          uz_cyr: 'Янги усул мактабларини кўпайтириш ва илмга бепарволикдан қутулиш ҳақидаги мақола.',
        },
        content: {
          uz_lat:
            'Maktablarimizni isloh qilmas ekanmiz, taraqqiyot karvonidan ortda qolaveramiz. Ota-onalar bolalarini faqat bozorga emas, avvalo ilm dargohiga yo‘llashlari kerak.',
          uz_cyr:
            'Мактабларимизни ислоҳ қилмас эканмиз, тараққиёт карвонидан ортда қолаверамиз. Ота-оналар болаларини фақат бозорга эмас, аввало илм даргоҳига йўллашлари керак.',
        },
      },
    ],
    poems: [
      {
        id: 'mun-poem-1',
        title: { uz_lat: '«Adibi soniy»dan o‘gitlar', uz_cyr: '«Адиби соний»дан ўгитлар' },
        year: '1907',
        text: {
          uz_lat:
            'Ota-onang xizmatida kamarbasta bo‘l,\nUstozingni hurmat qilgin, odobli bo‘l.\nIlm o‘rgan, hunar egalla yoshlik chog‘ing,\nShunda obod bo‘lar eling, nurli bog‘ing.',
          uz_cyr:
            'Ота-онанг хизматида камарбаста бўл,\nУстозингни ҳурмат қилгин, одобли бўл.\nИлм ўрган, ҳунар эгалла ёшлик чоғинг,\nШунда обод бўлар элинг, нурли боғинг.',
        },
      },
    ],
    memoirs: [
      {
        id: 'mun-mem-1',
        title: { uz_lat: 'Toshkent jadid maktablarining otasi', uz_cyr: 'Тошкент жадид мактабларининг отаси' },
        source: { uz_lat: 'Tarixiy xotiralardan', uz_cyr: 'Тарихий хотиралардан' },
        content: {
          uz_lat:
            'Munavvarqori o‘z uyida ham o‘qituvchilar uchun bepul seminarlar o‘tkazar, yangi darsliklarni sinovdan o‘tkazib, viloyatlarga tarqatar edi.',
          uz_cyr:
            'Мунавварқори ўз уйида ҳам ўқитувчилар учун бепул семинарлар ўтказар, янги дарсликларни синовдан ўтказиб, вилоятларга тарқатар эди.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Maktab — millatning yuragi, muallim esa uning jonidir.',
        uz_cyr: 'Мактаб — миллатнинг юраги, муаллим эса унинг жонидир.',
      },
      {
        uz_lat: 'Darslik bolaning yoshiga mos, sodda va tushunarli bo‘lishi shart.',
        uz_cyr: 'Дарслик боланинг ёшига мос, содда ва тушунарли бўлиши шарт.',
      },
    ],
  },

  ibrat: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va sayohatlari', uz_cyr: 'Болалиги ва саёҳатлари' },
        body: {
          uz_lat:
            'Is’hoqxon To‘ra Ibrat 1862-yilda Namangan yaqinidagi To‘raqo‘rg‘on qishlog‘ida tug‘ilgan. Qo‘qon madrasasida o‘qigan, so‘ngra Istanbul, Qohira, Makka, Bomboy va Kalkutta kabi shaharlarga safar qilib, 6 tilni mukammal o‘rgangan.',
          uz_cyr:
            'Исҳоқхон Тўра Ибрат 1862 йилда Наманган яқинидаги Тўрақўрғон қишлоғида туғилган. Қўқон мадрасасида ўқиган, сўнгра Истанбул, Қоҳира, Макка, Бомбой ва Калькутта каби шаҳарларга сафар қилиб, 6 тилни мукаммал ўрганган.',
        },
      },
      {
        heading: { uz_lat: 'Matbaachilik va ilmiy merosi', uz_cyr: 'Матбаачилик ва илмий мероси' },
        body: {
          uz_lat:
            'To‘raqo‘rg‘onda «Matbaai Is’hoqiya» bosmaxonasini, «Kutubxonai Is’hoqiya»ni va yangi usul maktabini tashkil etgan. «Lug‘ati sitta al-sina», «Jome’ ul-xutut», «Tarixi Farg‘ona» va «Mezon uz-zamon» asarlari muallifi.',
          uz_cyr:
            'Тўрақўрғонда «Матбааи Исҳоқия» босмахонасини, «Кутубхонаи Исҳоқия»ни ва янги усул мактабини ташкил этган. «Луғати ситта ал-сина», «Жомеъ ул-хутут», «Тарихи Фарғона» ва «Мезон уз-замон» асарлари муаллифи.',
        },
      },
    ],
    articles: [
      {
        id: 'ib-art-1',
        title: { uz_lat: 'Mezon uz-zamon (Zamon mezoni)', uz_cyr: 'Мезон уз-замон (Замон мезони)' },
        publication: 'Matbaai Is’hoqiya',
        year: '1914',
        summary: {
          uz_lat: 'Texnika, matbaa va zamonaviy ilmlarni ma’rifat bilan uyg‘unlashtirish haqidagi risola.',
          uz_cyr: 'Техника, матбаа ва замонавий илмларни маърифат билан уйғунлаштириш ҳақидаги рисола.',
        },
        content: {
          uz_lat:
            'Zamon taraqqiyoti bilan hamqadam bo‘lmoq uchun matbaa, kutubxona va xorijiy tillarni o‘rganish zarur. Yangilikdan cho‘chish emas, undan ilm yo‘lida foydalanish oqillikdir.',
          uz_cyr:
            'Замон тараққиёти билан ҳамқадам бўлмоқ учун матбаа, кутубхона ва хорижий тилларни ўрганиш зарур. Янгиликдан чўчиш эмас, ундан илм йўлида фойдаланиш оқилликдир.',
        },
      },
    ],
    poems: [
      {
        id: 'ib-poem-1',
        title: { uz_lat: 'Ilm va kitob haqida baytlar', uz_cyr: 'Илм ва китоб ҳақида байтлар' },
        year: '1910',
        text: {
          uz_lat:
            'Jahon ilmiga yo‘l — tillarni bilmoq,\nSaodat kaliti — kitob o‘qimoq.\nIbrat ol, ey do‘stim, o‘tgan zamondan,\nFoyda keltir elga har bir makondan.',
          uz_cyr:
            'Жаҳон илмига йўл — тилларни билмоқ,\nСаодат калити — китоб ўқимоқ.\nИбрат ол, эй дўстим, ўтган замондан,\nФойда келтир элга ҳар бир макондан.',
        },
      },
    ],
    memoirs: [
      {
        id: 'ib-mem-1',
        title: { uz_lat: 'To‘raqo‘rg‘ondagi ilk bosmaxona', uz_cyr: 'Тўрақўрғондаги илк босмахона' },
        source: { uz_lat: 'Farg‘ona vodiysi tarixiy manbalari', uz_cyr: 'Фарғона водийси тарихий манбалари' },
        content: {
          uz_lat:
            'Ibrat Orenburgdan bosmaxona mashinasini tuyalarda va poyezdda olib kelib, qishlog‘ida kitob bosishni yo‘lga qo‘ygan va atrofdagi barcha maktablarni darsliklar bilan ta’minlagan.',
          uz_cyr:
            'Ибрат Оренбургдан босмахона машинасини туяларда ва поездда олиб келиб, қишлоғида китоб босишни йўлга қўйган ва атрофдаги барча мактабларни дарсликлар билан таъминлаган.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Ilm-u ma’rifatning kaliti — tillarni bilish va kitobxonlikdir.',
        uz_cyr: 'Илм-у маърифатнинг калити — тилларни билиш ва китобхонликдир.',
      },
      {
        uz_lat: 'Matbaa va texnologiya ta’lim sifatini oshirishning eng tezkor vositasidir.',
        uz_cyr: 'Матбаа ва технология таълим сифатини оширишнинг энг тезкор воситасидир.',
      },
    ],
  },

  qodiriy: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Abdulla Qodiriy (Julqunboy) 1894-yil 10-aprelda Toshkentning Eskijo‘va mahallasida bog‘bon Qodir bobo oilasida tug‘ilgan. Eski maktabda, so‘ngra rus-tuzem maktabida va Abulqosim madrasasida tahsil olgan.',
          uz_cyr:
            'Абдулла Қодирий (Жулқунбой) 1894 йил 10 апрелда Тошкентнинг Эскижўва маҳалласида боғбон Қодир бобо оиласида туғилган. Эски мактабда, сўнгра рус-тузем мактабида ва Абулқосим мадрасасида таҳсил олган.',
        },
      },
      {
        heading: { uz_lat: 'Ijodiy faoliyati', uz_cyr: 'Ижодий фаолияти' },
        body: {
          uz_lat:
            '«Mushtum» jurnalida hajviy asarlari bilan jamiyat illatlarini tanqid qilgan. «O‘tkan kunlar» (1925) va «Mehrobdan chayon» (1929) romanlari bilan o‘zbek romanchiligiga asos solgan.',
          uz_cyr:
            '«Муштум» журналида ҳажвий асарлари билан жамият иллатларини танқид қилган. «Ўткан кунлар» (1925) ва «Меҳробдан чаён» (1929) романлари билан ўзбек романчилигига асос солган.',
        },
      },
    ],
    articles: [
      {
        id: 'qod-art-1',
        title: { uz_lat: 'Kalvak maxzumning xotira daftaridan', uz_cyr: 'Калвак махзумнинг хотира дафтаридан' },
        publication: 'Mushtum jurnali',
        year: '1923',
        summary: {
          uz_lat: 'Eski mutaassiblik va jaholatni hajv ostiga oluvchi publitsistik turkum.',
          uz_cyr: 'Эски мутаассиблик ва жаҳолатни ҳажв остига олувчи публицистик туркум.',
        },
        content: {
          uz_lat:
            'Kulgi va hajv — jamiyatning illatlarini davolovchi eng ta’sirchan vositadir. Qodiriy jaholat va riyokorlikni kulgi orqali fosh etgan.',
          uz_cyr:
            'Кулги ва ҳажв — жамиятнинг иллатларини даволовчи энг таъсирчан воситадир. Қодирий жаҳолат ва риёкорликни кулги орқали фош этган.',
        },
      },
    ],
    poems: [
      {
        id: 'qod-poem-1',
        title: { uz_lat: 'Ahvolimiz', uz_cyr: 'Аҳволимиз' },
        year: '1915',
        text: {
          uz_lat:
            'Ko‘r bizning ahvolimiz, g‘aflatda qanday yotamiz,\nJoyi kelgan chog‘da vijdonni pulga sotamiz.\nQani bizda ilm-u fan, qani hunar, qani or?\nUyg‘onaylik, ey birodar, bo‘lmaylik elga xor!',
          uz_cyr:
            'Кўр бизнинг аҳволимиз, ғафлатда қандай ётамиз,\nЖойи келган чоғда виждонни пулга сотамиз.\nҚани бизда илм-у фан, қани ҳунар, қани ор?\nУйғонайлик, эй биродар, бўлмайлик элга хор!',
        },
      },
    ],
    memoirs: [
      {
        id: 'qod-mem-1',
        title: { uz_lat: 'Otam haqida (Habibulla Qodiriy esdaliklari)', uz_cyr: 'Отам ҳақида (Ҳабибулла Қодирий эсдаликлари)' },
        source: { uz_lat: 'Habibulla Qodiriy xotiralaridan', uz_cyr: 'Ҳабибулла Қодирий хотираларидан' },
        content: {
          uz_lat:
            'Abdulla Qodiriy uyda o‘z farzandlariga hamisha mehribon, lekin intizom va halollikda qat’iy edi. U bog‘dorchilikni sevar, har bir gul va daraxtni parvarishlashni bola tarbiyasiga qiyoslar edi.',
          uz_cyr:
            'Абдулла Қодирий уйда ўз фарзандларига ҳамиша меҳрибон, лекин интизом ва ҳалолликда қатъий эди. У боғдорчиликни севар, ҳар бир гул ва дарахтни парваришлашни бола тарбиясига қиёслар эди.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Moziyga qaytib ish ko‘rish xayrlidir.',
        uz_cyr: 'Мозийга қайтиб иш кўриш хайрлидир.',
      },
      {
        uz_lat: 'Badiiy adabiyot yoshlarda yuksak did, halollik va insoniy tuyg‘ularni tarbiyalaydi.',
        uz_cyr: 'Бадиий адабиёт ёшларда юксак дид, ҳалоллик ва инсоний туйғуларни тарбиялайди.',
      },
    ],
  },

  cholpon: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Abdulhamid Sulaymon o‘g‘li Cho‘lpon 1897-yilda Andijonning Qatorterak mahallasida tug‘ilgan. Madrasada arab, fors, turk tillarini, rus-tuzem maktabida esa rus va yevropa adabiyotini o‘rgangan.',
          uz_cyr:
            'Абдулҳамид Сулаймон ўғли Чўлпон 1897 йилда Андижоннинг Қатортерак маҳалласида туғилган. Мадрасада араб, форс, турк тилларини, рус-тузем мактабида эса рус ва европа адабиётини ўрганган.',
        },
      },
      {
        heading: { uz_lat: 'Adabiy va tarjimonlik faoliyati', uz_cyr: 'Адабий ва таржимонлик фаолияти' },
        body: {
          uz_lat:
            '«Uyg‘onish», «Buloqlar», «Tong sirlari» she’riy to‘plamlari va «Kecha va kunduz» romani bilan yangi o‘zbek adabiyotini yuksak bosqichga olib chiqqan. Shekspirning «Hamlet»ini, Pushkin va Tagor asarlarini tarjima qilgan.',
          uz_cyr:
            '«Уйғониш», «Булоқлар», «Тонг сирлари» шеърий тўпламлари ва «Кеча ва кундуз» романи билан янги ўзбек адабиётини юксак босқичга олиб чиққан. Шекспирнинг «Ҳамлет»ини, Пушкин ва Тагор асарларини таржима қилган.',
        },
      },
    ],
    articles: [
      {
        id: 'cho-art-1',
        title: { uz_lat: 'Adabiyot nadir?', uz_cyr: 'Адабиёт надир?' },
        publication: 'Sadoyi Turkiston',
        year: '1914',
        summary: {
          uz_lat: 'Cho‘lponning 17 yoshida yozgan mashhur adabiy-ma’rifiy manifest maqolasi.',
          uz_cyr: 'Чўлпоннинг 17 ёшида ёзган машҳур адабий-маърифий манифест мақоласи.',
        },
        content: {
          uz_lat:
            'Adabiyot chin ma’nosi ila o‘lgan, so‘ngan, qoralgan, o‘chgan, yarador ko‘ngillarga ruh bermak uchun, faqat vujudimizga emas, qonlarimizga qadar singishgan qora balchiqlarni tozalaydurgan o‘tkir yurak kirlarini yuvadurg‘on toza ma’rifat bulog‘idur. Adabiyot yashasa — millat yashar.',
          uz_cyr:
            'Адабиёт чин маъноси ила ўлган, сўнган, қоралган, ўчган, ярадор кўнгилларга руҳ бермак учун, фақат вужудимизга эмас, қонларимизга қадар сингишган қора балчиқларни тозалайдурган ўткир юрак кирларини ювадурғон тоза маърифат булоғидур. Адабиёт яшаса — миллат яшар.',
        },
      },
    ],
    poems: [
      {
        id: 'cho-poem-1',
        title: { uz_lat: 'Go‘zal', uz_cyr: 'Гўзал' },
        year: '1922',
        text: {
          uz_lat:
            'Qorong‘u kechada ko‘kka ko‘z tikib,\nEng yorug‘ yulduzdan seni so‘raymen.\nUl yulduz uyalib, boshini bukib,\nAytadur: «Men uni tushda ko‘ramen...»',
          uz_cyr:
            'Қоронғу кечада кўкка кўз тикиб,\nЭнг ёруғ юлдуздан сени сўраймен.\nУл юлдуз уялиб, бошини букиб,\nАйтадур: «Мен уни тушда кўрамен...»',
        },
      },
    ],
    memoirs: [
      {
        id: 'cho-mem-1',
        title: { uz_lat: 'Cho‘lponning nozik qalbi va xotiralari', uz_cyr: 'Чўлпоннинг нозик қалби ва хотиралари' },
        source: { uz_lat: 'Adabiy xotiralardan', uz_cyr: 'Адабий хотиралардан' },
        content: {
          uz_lat:
            'Zamondoshlari Cho‘lponni nihoyatda kamtar, she’rni yurakdan o‘qiydigan va yosh shoirlarga doimo dalda beruvchi mehribon ustoz sifatida eslashadi.',
          uz_cyr:
            'Замондошлари Чўлпонни ниҳоятда камтар, шеърни юракдан ўқийдиган ва ёш шоирларга доимо далда берувчи меҳрибон устоз сифатида эслашади.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Adabiyot yashasa — millat yashar.',
        uz_cyr: 'Адабиёт яшаса — миллат яшар.',
      },
      {
        uz_lat: 'Ko‘ngil — ozodlik va go‘zallik manbaidir.',
        uz_cyr: 'Кўнгил — озодлик ва гўзаллик манбаидир.',
      },
    ],
  },

  hamza: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Hamza Hakimzoda Niyoziy 1889-yilda Qo‘qonda tabib oilasida tug‘ilgan. Madrasada va rus-tuzem maktabida o‘qigan, musiqaga va she’riyatga katta qiziqish bildirgan.',
          uz_cyr:
            'Ҳамза Ҳакимзода Ниёзий 1889 йилда Қўқонда табиб оиласида туғилган. Мадрасада ва рус-тузем мактабида ўқиган, мусиқага ва шеъриятга катта қизиқиш билдирган.',
        },
      },
      {
        heading: { uz_lat: 'Maktab va darslik faoliyati', uz_cyr: 'Мактаб ва дарслик фаолияти' },
        body: {
          uz_lat:
            'Qo‘qon va Marg‘ilonda kambag‘al bolalari uchun bepul yangi usul maktablari ochgan. «Yengil adabiyot», «O‘qish kitobi», «Qiroat kitobi» darsliklarini yozgan.',
          uz_cyr:
            'Қўқон ва Марғилонда камбағал болалари учун бепул янги усул мактаблари очган. «Енгил адабиёт», «Ўқиш китоби», «Қироат китоби» дарсликларини ёзган.',
        },
      },
    ],
    articles: [
      {
        id: 'ham-art-1',
        title: { uz_lat: 'Maktab va kambag‘al bolalar ta’limi', uz_cyr: 'Мактаб ва камбағал болалар таълими' },
        publication: 'Kengash jurnali',
        year: '1917',
        summary: {
          uz_lat: 'Ta’lim hamma bolalar uchun ochiq va bepul bo‘lishi zarurligi haqida.',
          uz_cyr: 'Таълим ҳамма болалар учун очиқ ва бепул бўлиши зарурлиги ҳақида.',
        },
        content: {
          uz_lat:
            'Ilm faqat boylarning emas, har bir insonning haqqidir. Kambag‘al bolalarni o‘qitish jamiyatning burchidir.',
          uz_cyr:
            'Илм фақат бойларнинг эмас, ҳар бир инсоннинг ҳаққидир. Камбағал болаларни ўқитиш жамиятнинг бурчидир.',
        },
      },
    ],
    poems: [
      {
        id: 'ham-poem-1',
        title: { uz_lat: 'O‘qi!', uz_cyr: 'Ўқи!' },
        year: '1914',
        text: {
          uz_lat:
            'O‘qi, o‘g‘lim, ilm istasang har zamon,\nG‘ayrat qilgin, bo‘lma aslo dangasa.\nIlm bilan ravshan bo‘lar bu jahon,\nOdob bilan bezanar har bir inson.',
          uz_cyr:
            'Ўқи, ўғлим, илм истасанг ҳар замон,\nҒайрат қилгин, бўлма асло дангаса.\nИлм билан равшан бўлар бу жаҳон,\nОдоб билан безанар ҳар бир инсон.',
        },
      },
    ],
    memoirs: [
      {
        id: 'ham-mem-1',
        title: { uz_lat: 'Qo‘qondagi bepul jadid maktabi', uz_cyr: 'Қўқондаги бепул жадид мактаби' },
        source: { uz_lat: 'Shogirdlari xotiralaridan', uz_cyr: 'Шогирдлари хотираларидан' },
        content: {
          uz_lat:
            'Hamza darslarda qo‘shiq va she’rlardan foydalanib, bolalarni tezda o‘qishga qiziqtirar, darsliklarni esa o‘z qo‘li bilan ko‘chirib tarqatar edi.',
          uz_cyr:
            'Ҳамза дарсларда қўшиқ ва шеърлардан фойдаланиб, болаларни тезда ўқишга қизиқтирар, дарсликларни эса ўз қўли билан кўчириб тарқатар эди.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Ilm istasang, avval odob va g‘ayratni mahkam tut.',
        uz_cyr: 'Илм истасанг, аввал одоб ва ғайратни маҳкам тут.',
      },
    ],
  },

  ayniy: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ta’limi', uz_cyr: 'Болалиги ва таълими' },
        body: {
          uz_lat:
            'Sadriddin Ayniy 1878-yilda Buxoro amirligining Soktare qishlog‘ida tug‘ilgan. Yoshligida ota-onasidan erta ayrilib, Buxoro madrasalarida mashaqqat bilan o‘qib, yetuk alloma darajasiga yetgan.',
          uz_cyr:
            'Садриддин Айний 1878 йилда Бухоро амирлигининг Соктаре қишлоғида туғилган. Ёшлигида ота-онасидан эрта айрилиб, Бухоро мадрасаларида машаққат билан ўқиб, етук аллома даражасига етган.',
        },
      },
      {
        heading: { uz_lat: 'Pedagogik va ilmiy merosi', uz_cyr: 'Педагогик ва илмий мероси' },
        body: {
          uz_lat:
            '1909-yilda Buxoro jadid maktablari uchun mashhur «Tahzib us-sibyon» («Bolalar tarbiyasi») darsligini yaratgan. Keyinchalik Fanlar akademiyasining ilk prezidenti va o‘zbek-tojik adabiyotining ustoz adibi bo‘lgan.',
          uz_cyr:
            '1909 йилда Бухоро жадид мактаблари учун машҳур «Таҳзиб ус-сибён» («Болалар тарбияси») дарслигини яратган. Кейинчалик Фанлар академиясининг илк президенти ва ўзбек-тожик адабиётининг устоз адиби бўлган.',
        },
      },
    ],
    articles: [
      {
        id: 'ayn-art-1',
        title: { uz_lat: 'Yangi usul maktablarining foydasi', uz_cyr: 'Янги усул мактабларининг фойдаси' },
        publication: 'Buxoro matbuoti',
        year: '1912',
        summary: {
          uz_lat: 'Eski maktabdagi jismoniy jazo o‘rniga mehr va tushuntirish metodini qo‘llash haqida.',
          uz_cyr: 'Эски мактабдаги жисмоний жазо ўрнига меҳр ва тушунтириш методини қўллаш ҳақида.',
        },
        content: {
          uz_lat:
            'Bolalar qo‘rquv va kaltak ostida emas, balki tushunish, hayotiy hikoya va mehr muhitida ilmni tezroq o‘zlashtiradilar.',
          uz_cyr:
            'Болалар қўрқув ва калтак остида эмас, балки тушуниш, ҳаётий ҳикоя ва меҳр муҳитида илмни тезроқ ўзлаштирадилар.',
        },
      },
    ],
    poems: [
      {
        id: 'ayn-poem-1',
        title: { uz_lat: '«Tahzib us-sibyon»dan tarbiya bayti', uz_cyr: '«Таҳзиб ус-сибён»дан тарбия байти' },
        year: '1909',
        text: {
          uz_lat:
            'Kitob — eng sodiq do‘stingdir sening,\nBilim — yorug‘ yo‘ldoshingdir sening.\nHar tongda pokiza bo‘l, vaqtni saqla,\nUstozing o‘gitini dilga joyla.',
          uz_cyr:
            'Китоб — энг содиқ дўстингдир сенинг,\nБилим — ёруғ йўлдошингдир сенинг.\nҲар тонгда покиза бўл, вақтни сақла,\nУстозинг ўгитини дилга жойла.',
        },
      },
    ],
    memoirs: [
      {
        id: 'ayn-mem-1',
        title: { uz_lat: '«Eski maktab»dan parcha', uz_cyr: '«Эски мактаб»дан парча' },
        source: { uz_lat: 'Sadriddin Ayniy «Esdaliklar»', uz_cyr: 'Садриддин Айний «Эсдаликлар»' },
        content: {
          uz_lat:
            'Eski maktabda o‘qigan davrimda ma’nosini tushunmay yillar davomida yodlaganimizni keyinchalik jadid maktabida bir necha oyda tushunib o‘rgatish mumkinligini ko‘rdim.',
          uz_cyr:
            'Эски мактабда ўқиган давримда маъносини тушунмай йиллар давомида ёдлаганимизни кейинчалик жадид мактабида бир неча ойда тушуниб ўргатиш мумкинлигини кўрдим.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Kitob — insonni kamolotga yetaklovchi eng sodiq ustozdir.',
        uz_cyr: 'Китоб — инсонни камолотга етаклавчи энг содиқ устоздир.',
      },
    ],
  },

  zohiriy: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va faoliyati', uz_cyr: 'Болалиги ва фаолияти' },
        body: {
          uz_lat:
            'Ashurali Zohiriy 1885-yilda Qo‘qon yaqinidagi Oyim qishlog‘ida tug‘ilgan. Yangi usul maktablarida dars bergan, «Sadoyi Farg‘ona» gazetasining muharriri sifatida faoliyat yuritgan.',
          uz_cyr:
            'Ашурали Зоҳирий 1885 йилда Қўқон яқинидаги Ойим қишлоғида туғилган. Янги усул мактабларида дарс берган, «Садойи Фарғона» газетасининг муҳаррири сифатида фаолият юритган.',
        },
      },
    ],
    articles: [
      {
        id: 'zoh-art-1',
        title: { uz_lat: 'Ona tili va imlo masalasi', uz_cyr: 'Она тили ва имло масаласи' },
        publication: 'Sadoyi Farg‘ona',
        year: '1914',
        summary: {
          uz_lat: 'O‘zbek tilining imlo qoidalarini birxillashtirish va savodxonlikni oshirish haqida.',
          uz_cyr: 'Ўзбек тилининг имло қоидаларини бирхиллаштириш ва саводхонликни ошириш ҳақида.',
        },
        content: {
          uz_lat:
            'Ona tili imlosini puxta o‘rgatish barcha boshqa fanlarni o‘zlashtirishning poydevoridir. Muallimning nutqi va yozuvi o‘quvchiga namuna bo‘lishi kerak.',
          uz_cyr:
            'Она тили имлосини пухта ўргатиш барча бошқа фанларни ўзлаштиришнинг пойдеворидир. Муаллимнинг нутқи ва ёзуви ўқувчига намуна бўлиши керак.',
        },
      },
    ],
    poems: [
      {
        id: 'zoh-poem-1',
        title: { uz_lat: 'Til qadri', uz_cyr: 'Тил қадри' },
        year: '1916',
        text: {
          uz_lat:
            'Ona tiling — sening qalbing, borlig‘ing,\nUni asra, elga ulash yorug‘lik.\nSo‘zing toza bo‘lsa, fikring ravondir,\nIlm-u adab bilan millat omondir.',
          uz_cyr:
            'Она тилинг — сенинг қалбинг, борлиғинг,\nУни асра, элга улаш ёруғлик.\nСўзинг тоза бўлса, фикринг равондир,\nИлм-у адаб билан миллат омондир.',
        },
      },
    ],
    memoirs: [
      {
        id: 'zoh-mem-1',
        title: { uz_lat: 'Qo‘qon muallimlar kursi xotirasi', uz_cyr: 'Қўқон муаллимлар курси хотираси' },
        source: { uz_lat: 'Farg‘ona maorif tarixi', uz_cyr: 'Фарғона маориф тарихи' },
        content: {
          uz_lat:
            'Ashurali Zohiriy Qo‘qonda o‘qituvchilar tayyorlash kurslarini ochib, yosh muallimlarga yangi metodika va imlo asoslarini o‘rgatgan.',
          uz_cyr:
            'Ашурали Зоҳирий Қўқонда ўқитувчилар тайёрлаш курсларини очиб, ёш муаллимларга янги методика ва имло асосларини ўргатган.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Millatning borligi va taraqqiyoti uning ona tili sofligi va ta’limiga bog‘liqdir.',
        uz_cyr: 'Миллатнинг борлиги ва тараққиёти унинг она тили софлиги ва таълимига боғлиқдир.',
      },
    ],
  },

  usmonnosir: {
    bioSections: [
      {
        heading: { uz_lat: 'Bolaligi va ijodi', uz_cyr: 'Болалиги ва ижоди' },
        body: {
          uz_lat:
            'Usmon Nosir 1912-yil 13-noyabrda Namanganda tug‘ilgan. Yoshligidan she’riyat va tarjimaga qiziqib, «Quyosh bilan suhbat», «Yurak», «Mehrim» to‘plamlarini yaratgan.',
          uz_cyr:
            'Усмон Носир 1912 йил 13 ноябрда Наманганда туғилган. Ёшлигидан шеърият ва таржимага қизиқиб, «Қуёш билан суҳбат», «Юрак», «Меҳрим» тўпламларини яратган.',
        },
      },
    ],
    articles: [
      {
        id: 'un-art-1',
        title: { uz_lat: 'Yosh ijodkorlar va tarjima san’ati', uz_cyr: 'Ёш ижодкорлар ва таржима санъати' },
        publication: 'Adabiy maqolalar',
        year: '1935',
        summary: {
          uz_lat: 'So‘z mas’uliyati va jahon adabiyotini ona tiliga mahorat bilan o‘girish haqida.',
          uz_cyr: 'Сўз масъулияти ва жаҳон адабиётини она тилига маҳорат билан ўгириш ҳақида.',
        },
        content: {
          uz_lat:
            'Har bir so‘z yurakdan chiqishi va o‘quvchi qalbini uyg‘otishi lozim. Ilhom tinimsiz mehnat bilan birlashganda haqiqiy san’at tug‘iladi.',
          uz_cyr:
            'Ҳар бир сўз юракдан чиқиши ва ўқувчи қалбини уйғотиши лозим. Илҳом тинимсиз меҳнат билан бирлашганда ҳақиқий санъат туғилади.',
        },
      },
    ],
    poems: [
      {
        id: 'un-poem-1',
        title: { uz_lat: 'Yurak', uz_cyr: 'Юрак' },
        year: '1935',
        text: {
          uz_lat:
            'Yurak, sensan mening sozim,\nTilimni nayga jo‘r etding.\nKo‘zim oqida oq qog‘oz,\nUni rangin gulzor etding!',
          uz_cyr:
            'Юрак, сенсан менинг созим,\nТилимни найга жўр этдинг.\nКўзим оқида оқ қоғоз,\nУни рангин гулзор этдинг!',
        },
      },
      {
        id: 'un-poem-2',
        title: { uz_lat: 'Nil va Rim (parcha)', uz_cyr: 'Нил ва Рим (парча)' },
        year: '1936',
        text: {
          uz_lat:
            'Bargday uzilib ketmasam,\nYurt ko‘nglida yashayman.\nShe’rlarimning har satrida\nEzgulikni kuylayman.',
          uz_cyr:
            'Баргдай узилиб кетмасам,\nЮрт кўнглида яшайман.\nШеърларимнинг ҳар сатрида\nЭзгуликни куйлайман.',
        },
      },
    ],
    memoirs: [
      {
        id: 'un-mem-1',
        title: { uz_lat: 'Shoirning yorqin xotirasi', uz_cyr: 'Шоирнинг ёрқин хотираси' },
        source: { uz_lat: 'Namangan adabiy muzeyi materiallaridan', uz_cyr: 'Наманган адабий музейи материалларидан' },
        content: {
          uz_lat:
            'Usmon Nosir 22 yoshidayoq Pushkinning «Bog‘chasaroy fontani»ni o‘zbek tiliga beqiyos mahorat bilan tarjima qilib, ustoz shoirlarni hayratda qoldirgan.',
          uz_cyr:
            'Усмон Носир 22 ёшидаёқ Пушкиннинг «Боғчасарой фонтани»ни ўзбек тилига беқиёс маҳорат билан таржима қилиб, устоз шоирларни ҳайратда қолдирган.',
        },
      },
    ],
    wiseQuotes: [
      {
        uz_lat: 'Ilhom va mehnat birlashgan joyda haqiqiy ijod tug‘iladi.',
        uz_cyr: 'Илҳом ва меҳнат бирлашган жойда ҳақиқий ижод туғилади.',
      },
    ],
  },
};

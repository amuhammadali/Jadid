import { JadidMentor, LocalizedText } from '../types';
import { PdfDocumentData } from '../components/ui/PdfDocumentModal';

interface MentorWorkDetail {
  externalUrl?: string;
  sourcePlatform?: string;
  summary: LocalizedText;
  keyIdeas: LocalizedText;
  pedagogicalValue: LocalizedText;
}

const WORK_DETAILS_BY_TITLE: Record<string, MentorWorkDetail> = {
  // 1. Abdulla Avloniy
  'Turkiy guliston yoxud axloq (1913)': {
    externalUrl:
      'https://www.ziyouz.com/books/axloq_va_odob/Abdulla%20Avloniy.%20Turkiy%20Guliston%20yoxud%20axloq.pdf',
    sourcePlatform: 'Ziyouz.com PDF',
    summary: {
      uz_lat:
        'Oʻzbek pedagogikasi va axloqshunosligining asosiy asari. Unda yaxshi va yomon xulqlar, tarbiyaning uch asosiy yoʻnalishi (badan, fikr va axloq tarbiyasi) tizimli bayon etilgan.',
      uz_cyr:
        'Ўзбек педагогикаси ва ахлоқшунослигининг асосий асари. Унда яхши ва ёмон хулқлар, тарбиянинг уч асосий йўналиши (бадан, фикр ва ахлоқ тарбияси) тизимли баён этилган.',
    },
    keyIdeas: {
      uz_lat:
        'Asardan asl parchalar va boblar:\n\n1. TARBIYANING ZAMONI: «Alhosil, tarbiya bizlar uchun yo hayot – yo mamot, yo najot – yo halokat, yo saodat – yo falokat masalasidir. Tarbiyani tugʻilgan kundan boshlamak, vujudimizni quvvatlanturmak, fikrimizni nurlandurmak, axloqimizni goʻzallandurmak, zehnimizni ravshanlandurmak lozimdir».\n\n2. BADAN TARBIYASI: «Sogʻlom fikr, yaxshi axloq, ilm-u maʼrifatga ega boʻlmoq uchun badanni tarbiya qilmak zarurdir. Badani tarbiyasiz kishining fikri ham zaif boʻlur».\n\n3. FIKR TARBIYASI: «Fikr tarbiyasi eng kerakli, koʻpdan beri taqdir qilinub kelgan, muallimlarning diqqatlariga suyalgan, vijdonlariga yuklangan muqaddas bir vazifadur».\n\n4. AXLOQ TARBIYASI (Yaxshi xulqlar): Fatonat (aql-idrok), Diyonat, Islomiyat, Shijoat, Gʻayrat, Riyozat, Qanoat, Sabr, Ilm, Intizom, Vijdon, Vatan sevgisi, Haqshunoslik, Iffat, Hayo, Idrok va Zako.',
      uz_cyr:
        'Асардан асл парчалар ва боблар:\n\n1. ТАРБИЯНИНГ ЗАМОНИ: «Алҳосил, тарбия бизлар учун ё ҳаёт – ё мамот, ё нажот – ё ҳалокат, ё саодат – ё фалокат масаласидир. Тарбияни туғилган кундан бошламак, вужудимизни қувватлантурмак, фикримизни нурландурмак, ахлоқимизни гўзалландурмак, зеҳнимизни равшанландурмак лозимдир».\n\n2. БАДАН ТАРБИЯСИ: «Соғлом фикр, яхши ахлоқ, илм-у маърифатга эга бўлмоқ учун баданни тарбия қилмак зарурдир. Бадани тарбиясиз кишининг фикри ҳам заиф бўлур».\n\n3. ФИКР ТАРБИЯСИ: «Фикр тарбияси энг керакли, кўпдан бери тақдир қилинуб келган, муаллимларнинг диққатларига суялган, виждонларига юкланган муқаддас бир вазифадур».\n\n4. АХЛОҚ ТАРБИЯСИ (Яхши хулқлар): Фатонат (ақл-идрок), Диёнат, Исломият, Шижоат, Ғайрат, Риёзат, Қаноат, Сабр, Илм, Интизом, Виждон, Ватан севгиси, Ҳақшунослик, Иффат, Ҳаё, Идрок ва Зако.',
    },
    pedagogicalValue: {
      uz_lat:
        'Zamonaviy darslarda tarbiyaviy maqsadlarni belgilash, oʻquvchilarda axloqiy immunitet va tanqidiy fikrlashni shakllantirish uchun asosiy manba.',
      uz_cyr:
        'Замонавий дарсларда тарбиявий мақсадларни белгилаш, ўқувчиларда ахлоқий иммунитет ва танқидий фикрлашни шакллантириш учун асосий манба.',
    },
  },
  'Birinchi muallim (1909)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Usuli savtiya (tovush) metodiga asoslangan ilk oʻzbekcha alifbo va savod chiqarish darsligi.',
      uz_cyr:
        'Усули савтия (товуш) методига асосланган илк ўзбекча алифбо ва савод чиқариш дарслиги.',
    },
    keyIdeas: {
      uz_lat:
        '• Harflarni quruq yodlash oʻrniga tovush va boʻgʻin orqali tez va ongli oʻqishga oʻrgatish.\n• Bolalar yoshiga mos qisqa, tushunarli va tarbiyaviy matnlar.',
      uz_cyr:
        '• Ҳарфларни қуруқ ёдлаш ўрнига товуш ва бўғин орқали тез ва онгли ўқишга ўргатиш.\n• Болалар ёшига мос қисқа, тушунарли ва тарбиявий матнлар.',
    },
    pedagogicalValue: {
      uz_lat:
        'Boshlangʻich sinflarda savod oʻrgatishning bosqichma-bosqich va koʻrgazmali metodikasini qoʻllashda foydali.',
      uz_cyr:
        'Бошланғич синфларда савод ўргатишнинг босқичма-босқич ва кўргазмали методикасини қўллашда фойдали.',
    },
  },
  'Ikkinchi muallim (1912)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        '«Birinchi muallim»ning mantiqiy davomi boʻlib, savod chiqargan bolalar uchun oʻqish, hikmat va axloqiy hikoyatlar majmuasidir.',
      uz_cyr:
        '«Биринчи муаллим»нинг мантиқий давоми бўлиб, савод чиқарган болалар учун ўқиш, ҳикмат ва ахлоқий ҳикоятлар мажмуасидир.',
    },
    keyIdeas: {
      uz_lat:
        '• Ilm, mehnatsevarlik, ota-onaga hurmat va doʻstlik haqidagi sheʼr va hikoyalar.\n• Oʻquvchini mustaqil mutolaaga va fikr yuritishga tayyorlash.',
      uz_cyr:
        '• Илм, меҳнатсеварлик, ота-онага ҳурмат ва дўстлик ҳақидаги шеър ва ҳикоялар.\n• Ўқувчини мустақил мутолаага ва фикр юритишга тайёрлаш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Boshlangʻich va oʻrta sinflarda matn ustida ishlash, ifodali oʻqish va axloqiy xulosa chiqarish darslarida qoʻllaniladi.',
      uz_cyr:
        'Бошланғич ва ўрта синфларда матн устида ишлаш, ифодали ўқиш ва ахлоқий хулоса чиқариш дарсларида қўлланилади.',
    },
  },
  'Maktab gulistoni (1915)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Yangi usul maktablarining yuqori sinf oʻquvchilari uchun moʻljallangan badiiy-tarbiyaviy oʻqish kitobi.',
      uz_cyr:
        'Янги усул мактабларининг юқори синф ўқувчилари учун мўлжалланган бадиий-тарбиявий ўқиш китоби.',
    },
    keyIdeas: {
      uz_lat:
        '• Sheʼriy va nasriy hikmatlar orqali oʻquvchida vatanparvarlik, maʼrifatga chanqoqlik va goʻzal didni tarbiyalash.',
      uz_cyr:
        '• Шеърий ва насрий ҳикматлар орқали ўқувчида ватанпарварлик, маърифатга чанқоқлик ва гўзал дидни тарбиялаш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Adabiyot va tarbiya soatlarida oʻquvchilarning estetik va maʼnaviy dunyoqarashini kengaytirishga xizmat qiladi.',
      uz_cyr:
        'Адабиёт ва тарбия соатларида ўқувчиларнинг эстетик ва маънавий дунёқарашини кенгайтиришга хизмат қилади.',
    },
  },

  // 2. Abdurauf Fitrat
  'Oila (1914)': {
    externalUrl: 'https://lib.afu.uz/index.php?do=download&id=482',
    sourcePlatform: 'AFU Kutubxona PDF',
    summary: {
      uz_lat:
        'Oilaviy hayot, sogʻlom avlod tarbiyasi, er-xotin va ota-ona masʼuliyati, farzandning jismoniy, aqliy va axloqiy kamolotini ilmiy asoslagan fundamental asar.',
      uz_cyr:
        'Оилавий ҳаёт, соғлом авлод тарбияси, эр-хотин ва ота-она масъулияти, фарзанднинг жисмоний, ақлий ва ахлоқий камолотини илмий асослаган фундаментал асар.',
    },
    keyIdeas: {
      uz_lat:
        'Asar mundarijasi va asl boblar:\n\nI QISM (Uylanish va oila boshqarish): Uylanishning foyda va zarari, mahr va toʻy xarajatlari, er-xotin huquqlari, iffat, gʻayrat, visol va murosa.\n\nII QISM (Farzand tarbiyasi):\n1. Badan tarbiyasi: homiladorlik davridan boshlab bolaning sogʻligi, tozaligi va ovqatlanishi.\n2. Aqliy tarbiya: bolada mustaqil fikrlash, qiziqish va mantiqiy savollar uygʻotish.\n3. Axloqiy tarbiya: halollik, jasorat, izzat-nafs va mehnatsevarlik.\n4. Maktab va qizlar ilmi: «Qizlarni oʻqitmasdan millatni tarbiyalab bo‘lmaydi».',
      uz_cyr:
        'Асар мундарижаси ва асл боблар:\n\nI ҚИСМ (Уйланиш ва оила бошқариш): Уйланишнинг фойда ва зарари, маҳр ва тўй харажатлари, эр-хотин ҳуқуқлари, иффат, ғайрат, висол ва муроса.\n\nII ҚИСМ (Фарзанд тарбияси):\n1. Бадан тарбияси: ҳомиладорлик давридан бошлаб боланинг соғлиги, тозалиги ва овқатланиши.\n2. Ақлий тарбия: болада мустақил фикрлаш, қизиқиш ва мантиқий саволлар уйғотиш.\n3. Ахлоқий тарбия: ҳалоллик, жасорат, иззат-нафс ва меҳнатсеварлик.\n4. Мактаб ва қизлар илми: «Қизларни ўқитмасдан миллатни тарбиялаб бўлмайди».',
    },
    pedagogicalValue: {
      uz_lat:
        'Oila va maktab hamkorligi, ota-onalar bilan ishlash hamda qizlar taʼlimini qoʻllab-quvvatlashda tayanch dastur.',
      uz_cyr:
        'Оила ва мактаб ҳамкорлиги, ота-оналар билан ишлаш ҳамда қизлар таълимини қўллаб-қувватлашда таянч дастур.',
    },
  },
  'Rahbari najot (1915)': {
    externalUrl:
      'https://ziyouz.com/books/adabiyotshunoslik/Abdurauf%20Fitrat.%20Tanlangan%20asarlar.%205-jild.pdf',
    sourcePlatform: 'Ziyouz.com PDF',
    summary: {
      uz_lat:
        '«Najot yoʻli» — inson va millat taraqqiyotining asosiy omillari: aql, ilm-maʼrifat, saʼy-harakat va axloqiy poklik haqidagi falsafiy-pedagogik risola.',
      uz_cyr:
        '«Нажот йўли» — инсон ва миллат тараққиётининг асосий омиллари: ақл, илм-маърифат, саъй-ҳаракат ва ахлоқий поклик ҳақидаги фалсафий-педагогик рисола.',
    },
    keyIdeas: {
      uz_lat:
        '• «Alloh bergan neʼmatlarning eng buyugi AQLdir».\n• Quruq taqlid va tanballikni tark etib, amaliy ilm va mehnatga tayanish.\n• Har bir qavm oʻz axloqini tuzatmas ekan, ahvoli oʻzgarmaydi.',
      uz_cyr:
        '• «Аллоҳ берган неъматларнинг энг буюги АҚЛдир».\n• Қуруқ тақлид ва танбалликни тарк этиб, амалий илм ва меҳнатга таяниш.\n• Ҳар бир қавм ўз ахлоқини тузатмас экан, аҳволи ўзгармайди.',
    },
    pedagogicalValue: {
      uz_lat:
        'Oʻquvchilarda tanqidiy tafakkur, tashabbuskorlik va shaxsiy masʼuliyatni tarbiyalashda qoʻllaniladi.',
      uz_cyr:
        'Ўқувчиларда танқидий тафаккур, ташаббускорлик ва шахсий масъулиятни тарбиялашда қўлланилади.',
    },
  },
  'Munozara (1909)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Buxorolik mudarris va yevropalik sayyoh oʻrtasidagi bahs shaklida yozilgan, eski maktab va usuli jadid taʼlimini qiyosiy tahlil qilgan asar.',
      uz_cyr:
        'Бухоролик мударрис ва европалик сайёҳ ўртасидаги баҳс шаклида ёзилган, эски мактаб ва усули жадид таълимини қиёсий таҳлил қилган асар.',
    },
    keyIdeas: {
      uz_lat:
        '• Dunyoviy fanlar, ona tili va zamonaviy oʻqitish metodlarining zaruriyati.\n• Mantiqiy dalillar va dialog orqali haqiqatni izlash madaniyati.',
      uz_cyr:
        '• Дунёвий фанлар, она тили ва замонавий ўқитиш методларининг зарурияти.\n• Мантиқий далиллар ва диалог орқали ҳақиқатни излаш маданияти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Debat, munozara va tanqidiy fikrlash darslarini tashkil etish uchun ajoyib namuna.',
      uz_cyr:
        'Дебат, мунозара ва танқидий фикрлаш дарсларини ташкил этиш учун ажойиб намуна.',
    },
  },
  'Oʻzbek adabiyoti namunalari (1928)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Turkiy va oʻzbek mumtoz adabiyoti tarixini ilmiy asosda tizimlashtirgan majmua.',
      uz_cyr:
        'Туркий ва ўзбек мумтоз адабиёти тарихини илмий асосда тизимлаштирган мажмуа.',
    },
    keyIdeas: {
      uz_lat:
        '• Yusuf Xos Hojib, Ahmad Yassaviy, Lutfiy, Navoiy kabi allomalar merosini milliy taʼlim dasturiga kiritish.',
      uz_cyr:
        '• Юсуф Хос Ҳожиб, Аҳмад Яссавий, Лутфий, Навоий каби алломалар меросини миллий таълим дастурига киритиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Adabiyot tarixi va milliy oʻzlikni anglash mashgʻulotlarida muhim ilmiy manba.',
      uz_cyr:
        'Адабиёт тарихи ва миллий ўзликни англаш машғулотларида муҳим илмий манба.',
    },
  },

  // 3. Mahmudxo'ja Behbudiy
  'Padarkush (1911)': {
    externalUrl:
      'https://www.ziyouz.com/kutubxona/adabiyot/uzbek-mumtoz-adabiyoti/mahmudxo-ja-behbudiy-padarkush-drama',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Oʻzbek dramaturgiyasining ilk namunasi — jaholat va tarbiyasizlik qanday fojialarga olib kelishini koʻrsatuvchi ibratli drama.',
      uz_cyr:
        'Ўзбек драматургиясининг илк намунаси — жаҳолат ва тарбиясизлик қандай фожиаларга олиб келишини кўрсатувчи ибратли драма.',
    },
    keyIdeas: {
      uz_lat:
        '• Ilmsiz boylik va nazoratsiz tarbiya farzandni ham, oilani ham halokatga yetaklaydi.\n• «Teatr — ibratxona» tamoyili.',
      uz_cyr:
        '• Илмсиз бойлик ва назоратсиз тарбия фарзандни ҳам, оилани ҳам ҳалокатга етаклайди.\n• «Театр — ибратхона» тамойили.',
    },
    pedagogicalValue: {
      uz_lat:
        'Sinfdan tashqari oʻqish, sahna koʻrinishlari va axloqiy muhokama darslarida kuchli tarbiyaviy vosita.',
      uz_cyr:
        'Синфдан ташқари ўқиш, саҳна кўринишлари ва ахлоқий муҳокама дарсларида кучли тарбиявий восита.',
    },
  },
  'Oyina jurnali (1913–1915)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Samarqandda nashr etilgan va maʼrifat, tarix, tilshunoslik hamda zamonaviy taʼlim masalalarini yoritgan nufuzli jurnal.',
      uz_cyr:
        'Самарқандда нашр этилган ва маърифат, тарих, тилшунослик ҳамда замонавий таълим масалаларини ёритган нуфузли журнал.',
    },
    keyIdeas: {
      uz_lat:
        '• «Ikki emas, toʻrt til lozim» — ona tili bilan birga arab, fors, rus va yevropa tillarini oʻrganish zaruriyati.\n• Dunyo ilm-fani va matbuotidan xabardor boʻlish.',
      uz_cyr:
        '• «Икки эмас, тўрт тил лозим» — она тили билан бирга араб, форс, рус ва европа тилларини ўрганиш зарурияти.\n• Дунё илм-фани ва матбуотидан хабардор бўлиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Oʻquvchilarda koʻp tillilik va mediasavodxonlik koʻnikmalarini rivojlantirishda ibrat manbai.',
      uz_cyr:
        'Ўқувчиларда кўп тиллилик ва медиасаводхонлик кўникмаларини ривожлантиришда ибрат манбаи.',
    },
  },
  'Muntaxabi jugʻrofiyai umumiy': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Yangi usul maktablari uchun yozilgan umumiy geografiya darsligi.',
      uz_cyr:
        'Янги усул мактаблари учун ёзилган умумий география дарслиги.',
    },
    keyIdeas: {
      uz_lat:
        '• Oʻquvchilarga dunyo xaritasi, qitʼalar, xalqlar va tabiiy hodisalar haqida tizimli bilim berish.',
      uz_cyr:
        '• Ўқувчиларга дунё харитаси, қитъалар, халқлар ва табиий ҳодисалар ҳақида тизимли билим бериш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Dunyoviy fanlarni ona tilida sodda va koʻrgazmali tushuntirish anʼanasini koʻrsatadi.',
      uz_cyr:
        'Дунёвий фанларни она тилида содда ва кўргазмали тушунтириш анъанасини кўрсатади.',
    },
  },
  'Kitobatul-atfol': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Bolalar va oʻquvchilarga insho, xat yozish va fikrni ravon bayon etishni oʻrgatuvchi qoʻllanma.',
      uz_cyr:
        'Болалар ва ўқувчиларга иншо, хат ёзиш ва фикрни равон баён этишни ўргатувчи қўлланма.',
    },
    keyIdeas: {
      uz_lat:
        '• Maktub va hujjat yozish odobi, aniq va hurmat bilan murojaat qilish madaniyati.',
      uz_cyr:
        '• Мактуб ва ҳужжат ёзиш одоби, аниқ ва ҳурмат билан мурожаат қилиш маданияти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Yozma nutq madaniyati va ijodiy insho yozish koʻnikmalarini shakllantirishda qoʻllaniladi.',
      uz_cyr:
        'Ёзма нутқ маданияти ва ижодий иншо ёзиш кўникмаларини шакллантиришда қўлланилади.',
    },
  },

  // 4. Munavvarqori Abdurashidxonov
  'Adibi avval (1907)': {
    externalUrl: 'https://mutolaa.com/uz/book/odob-axloq-kitobi',
    sourcePlatform: 'Mutolaa',
    summary: {
      uz_lat:
        'Toshkent jadid maktablari uchun yaratilgan ilk usuli savtiya alifbosi.',
      uz_cyr:
        'Тошкент жадид мактаблари учун яратилган илк усули савтия алифбоси.',
    },
    keyIdeas: {
      uz_lat:
        '• Qisqa muddatda tovush metodi bilan savod chiqarish.\n• Bolalarga yaqin hayotiy misollar orqali oʻqitish.',
      uz_cyr:
        '• Қисқа муддатда товуш методи билан савод чиқариш.\n• Болаларга яқин ҳаётий мисоллар орқали ўқитиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Boshlangʻich taʼlimda fonetik metod va oʻquvchi faolligini oshirish namunasidir.',
      uz_cyr:
        'Бошланғич таълимда фонетик метод ва ўқувчи фаоллигини ошириш намунасидир.',
    },
  },
  'Adibi soniy (1907)': {
    externalUrl:
      'https://www.ziyouz.com/kutubxona/tarix/munavvarqori-abdurashidxonov-adibus-soniy',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        '«Adibi avval»dan keyingi bosqich — axloqiy hikoyalar, odob qoidalari va ilk ilmiy tushunchalarni oʻrgatuvchi oʻqish kitobi.',
      uz_cyr:
        '«Адиби аввал»дан кейинги босқич — ахлоқий ҳикоялар, одоб қоидалари ва илк илмий тушунчаларни ўргатувчи ўқиш китоби.',
    },
    keyIdeas: {
      uz_lat:
        '• Ota-ona, ustoz, doʻstlar va jamiyat oldidagi odob meʼyorlari.\n• Halollik, pokizalik va vaqtni qadrlash.',
      uz_cyr:
        '• Ота-она, устоз, дўстлар ва жамият олдидаги одоб меъёрлари.\n• Ҳалоллик, покизалик ва вақтни қадрлаш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Sinf rahbari soatlari va boshlangʻich taʼlimda axloqiy tarbiya darslari uchun tayyor material.',
      uz_cyr:
        'Синф раҳбари соатлари ва бошланғич таълимда ахлоқий тарбия дарслари учун тайёр материал.',
    },
  },
  'Yer yuzi (Jugʻrofiya)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Yangi usul maktablari uchun yer tuzilishi, iqlim va mamlakatlar haqida sodda tilda yozilgan darslik.',
      uz_cyr:
        'Янги усул мактаблари учун ер тузилиши, иқлим ва мамлакатлар ҳақида содда тилда ёзилган дарслик.',
    },
    keyIdeas: {
      uz_lat:
        '• Tabiat hodisalarini ilmiy asosda tushuntirish va oʻquvchilarda kuzatuvchanlikni oshirish.',
      uz_cyr:
        '• Табиат ҳодисаларини илмий асосда тушунтириш ва ўқувчиларда кузатувчанликни ошириш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Tabiiy fanlarni amaliy hayot bilan bogʻlab oʻqitishga oʻrgatadi.',
      uz_cyr:
        'Табиий фанларни амалий ҳаёт билан боғлаб ўқитишга ўргатади.',
    },
  },
  'Tajvid (1911)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Toʻgʻri talaffuz, nutq aniqligi va qiroat qoidalarini tizimli oʻrgatuvchi darslik.',
      uz_cyr:
        'Тўғри талаффуз, нутқ аниқлиги ва қироат қоидаларини тизимли ўргатувчи дарслик.',
    },
    keyIdeas: {
      uz_lat:
        '• Tovushlarni toʻgʻri talaffuz qilish va matnni ravon oʻqish madaniyati.',
      uz_cyr:
        '• Товушларни тўғри талаффуз қилиш ва матнни равон ўқиш маданияти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Nutq texnikasi va ravon oʻqish koʻnikmalarini shakllantirishda ahamiyatli.',
      uz_cyr:
        'Нутқ техникаси ва равон ўқиш кўникмаларини шакллантиришда аҳамиятли.',
    },
  },

  // 5. Is'hoqxon Ibrat
  'Lugʻati sitta al-sina (1901)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Olti til — arab, fors, hind, turk, oʻzbek va rus tillari lugʻati. Markaziy Osiyoda koʻp tilli taʼlimning noyob namunasi.',
      uz_cyr:
        'Олти тил — араб, форс, ҳинд, турк, ўзбек ва рус тиллари луғати. Марказий Осиёда кўп тилли таълимнинг ноёб намунаси.',
    },
    keyIdeas: {
      uz_lat:
        '• Tillarni qiyosiy oʻrganish orqali jahon ilm-fani va madaniyatiga yoʻl ochish.',
      uz_cyr:
        '• Тилларни қиёсий ўрганиш орқали жаҳон илм-фани ва маданиятига йўл очиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Chet tillarini oʻqitishda qiyosiy metodika va lugʻat boyligini oshirishda namuna.',
      uz_cyr:
        'Чет тилларини ўқитишда қиёсий методика ва луғат бойлигини оширишда намуна.',
    },
  },
  'Jomeʼ ul-xutut (1912)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Dunyodagi 40 dan ortiq yozuv tizimlari tarixi va tahliliga bagʻishlangan ilmiy asar.',
      uz_cyr:
        'Дунёдаги 40 дан ортиқ ёзув тизимлари тарихи ва таҳлилига бағишланган илмий асар.',
    },
    keyIdeas: {
      uz_lat:
        '• Yozuv va matbaaning insoniyat taraqqiyotidagi oʻrni, savodxonlikni osonlashtirish.',
      uz_cyr:
        '• Ёзув ва матбаанинг инсоният тараққиётидаги ўрни, саводхонликни осонлаштириш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Tilshunoslik va tarix darslarida oʻquvchilarning ilmiy qiziqishini uygʻotadi.',
      uz_cyr:
        'Тилшунослик ва тарих дарсларида ўқувчиларнинг илмий қизиқишини уйғотади.',
    },
  },
  'Tarixi Fargʻona (1916)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Fargʻona vodiysi va Qoʻqon xonligi tarixi, madaniyati hamda maʼrifiy hayotiga oid muhim tarixiy manba.',
      uz_cyr:
        'Фарғона водийси ва Қўқон хонлиги тарихи, маданияти ҳамда маърифий ҳаётига оид муҳим тарихий манба.',
    },
    keyIdeas: {
      uz_lat:
        '• Oʻlka tarixini xolis oʻrganish va yoshlarda tarixiy xotirani shakllantirish.',
      uz_cyr:
        '• Ўлка тарихини холис ўрганиш ва ёшларда тарихий хотирани шакллантириш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Tarix va oʻlkashunoslik darslarida birlamchi manba sifatida foydali.',
      uz_cyr:
        'Тарих ва ўлкашунослик дарсларида бирламчи манба сифатида фойдали.',
    },
  },
  'Mezon uz-zamon': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        '«Zamon mezoni» — ilm-fan, texnika yangiliklari, matbaa, telefon va temiryoʻl kabi taraqqiyot vositalarini maʼrifat bilan uygʻunlashtirish haqidagi risola.',
      uz_cyr:
        '«Замон мезони» — илм-фан, техника янгиликлари, матбаа, телефон ва темирйўл каби тараққиёт воситаларини маърифат билан уйғунлаштириш ҳақидаги рисола.',
    },
    keyIdeas: {
      uz_lat:
        '• Zamonaviy texnologiyadan qoʻrqmaslik, aksincha uni xalq taʼlimi va farovonligi yoʻlida qoʻllash.',
      uz_cyr:
        '• Замонавий технологиядан қўрқмаслик, аксинча уни халқ таълими ва фаровонлиги йўлида қўллаш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Bugungi raqamli pedagogika va AI texnologiyalarini taʼlimga joriy etishning falsafiy asosi.',
      uz_cyr:
        'Бугунги рақамли педагогика ва AI технологияларини таълимга жорий этишнинг фалсафий асоси.',
    },
  },

  // 6. Abdulla Qodiriy
  'Oʻtkan kunlar (1925)': {
    externalUrl:
      'https://ziyouz.uz/kutubxona/asarlar/abdulla-qodiriy-otkan-kunlar-roman',
    sourcePlatform: 'Ziyouz.uz',
    summary: {
      uz_lat:
        'Oʻzbek romanchiligining ilk va eng buyuk durdonasi — Otabek va Kumush taqdiri orqali milliy uygʻonish, halollik va tarixiy saboqlar badiiy talqin qilingan.',
      uz_cyr:
        'Ўзбек романчилигининг илк ва энг буюк дурдонаси — Отабек ва Кумуш тақдири орқали миллий уйғониш, ҳалоллик ва тарихий сабоқлар бадиий талқин қилинган.',
    },
    keyIdeas: {
      uz_lat:
        '• «Moziyga qaytib ish koʻrish xayrlidir».\n• Adolat, sadoqat, ota-onaga hurmat va jamiyatdagi illatlarga qarshi kurash.',
      uz_cyr:
        '• «Мозийга қайтиб иш кўриш хайрлидир».\n• Адолат, садоқат, ота-онага ҳурмат ва жамиятдаги иллатларга қарши кураш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Oʻquvchilarda tarixiy xotira, yuksak badiiy did va axloqiy poklikni tarbiyalaydi.',
      uz_cyr:
        'Ўқувчиларда тарихий хотира, юксак бадиий дид ва ахлоқий покликни тарбиялайди.',
    },
  },
  'Mehrobdan chayon (1929)': {
    externalUrl:
      'https://ziyouz.uz/kutubxona/asarlar/abdulla-qodiriy-mehrobdan-chayon-roman',
    sourcePlatform: 'Ziyouz.uz',
    summary: {
      uz_lat:
        'Anvar va Raʼno obrazlari orqali halol ilm ahli bilan riyokorlik oʻrtasidagi maʼnaviy kurashni aks ettiruvchi roman.',
      uz_cyr:
        'Анвар ва Раъно образлари орқали ҳалол илм аҳли билан риёкорлик ўртасидаги маънавий курашни акс эттирувчи роман.',
    },
    keyIdeas: {
      uz_lat:
        '• Haqiqiy ziyolining vijdon pokligi, qatʼiyati va adolat yoʻlidagi jasorati.',
      uz_cyr:
        '• Ҳақиқий зиёлининг виждон поклиги, қатъияти ва адолат йўлидаги жасорати.',
    },
    pedagogicalValue: {
      uz_lat:
        'Vijdon, kasbiy halollik va shaxsiy printsipial pozitsiyani muhokama qilishda qimmatli manba.',
      uz_cyr:
        'Виждон, касбий ҳалоллик ва шахсий принципиал позицияни муҳокама қилишда қимматли манба.',
    },
  },
  'Obid ketmon (1934)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Halol mehnat, yer bilan tillashish va jamoaviy hamjihatlik mavzusidagi qissa.',
      uz_cyr:
        'Ҳалол меҳнат, ер билан тиллашиш ва жамоавий ҳамжиҳатлик мавзусидаги қисса.',
    },
    keyIdeas: {
      uz_lat:
        '• Mehnatsevarlik, tashabbuskorlik va oʻz kasbiga sadoqat.',
      uz_cyr:
        '• Меҳнатсеварлик, ташаббускорлик ва ўз касбига садоқат.',
    },
    pedagogicalValue: {
      uz_lat:
        'Mehnat tarbiyasi va masʼuliyat hissini shakllantirishda qoʻllaniladi.',
      uz_cyr:
        'Меҳнат тарбияси ва масъулият ҳиссини шакллантиришда қўлланилади.',
    },
  },
  'Baxtsiz kuyov (1915)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Isrofgarchilik, dabdabali toʻylar va jaholat oqibatlarini tanqid qiluvchi sahna asari.',
      uz_cyr:
        'Исрофгарчилик, дабдабали тўйлар ва жаҳолат оқибатларини танқид қилувчи саҳна асари.',
    },
    keyIdeas: {
      uz_lat:
        '• Tejamkorlik, aql bilan ish tutish va zararli urf-odatlardan voz kechish.',
      uz_cyr:
        '• Тежамкорлик, ақл билан иш тутиш ва зарарли урф-одатлардан воз кечиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Ijtimoiy-axloqiy muammolarni tahlil qilish va moliyaviy savodxonlik tarbiyasida foydali.',
      uz_cyr:
        'Ижтимоий-ахлоқий муаммоларни таҳлил қилиш ва молиявий саводхонлик тарбиясида фойдали.',
    },
  },

  // 7. Abdulhamid Cho'lpon
  'Kecha va kunduz (1936)': {
    externalUrl:
      'https://ziyouz.uz/kutubxona/asarlar/abdulhamid-cholpon-kecha-va-kunduz-roman',
    sourcePlatform: 'Ziyouz.uz',
    summary: {
      uz_lat:
        'Zebi taqdiri va Turkiston hayoti misolida xotin-qizlar huquqi, erk, maʼrifat va uygʻonish gʻoyalarini yuksak badiiy mahorat bilan ochib bergan roman.',
      uz_cyr:
        'Зеби тақдири ва Туркистон ҳаёти мисолида хотин-қизлар ҳуқуқи, эрк, маърифат ва уйғониш ғояларини юксак бадиий маҳорат билан очиб берган роман.',
    },
    keyIdeas: {
      uz_lat:
        '• Inson qadri, ayol va qizlarning ilm olish huquqi.\n• Xalqning maʼnaviy uygʻonishi — yorugʻ kelajak sharti.',
      uz_cyr:
        '• Инсон қадри, аёл ва қизларнинг илм олиш ҳуқуқи.\n• Халқнинг маънавий уйғониши — ёруғ келажак шарти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Adabiyot darslarida shaxs erkinligi, insonparvarlik va badiiy tahlil koʻnikmalarini rivojlantiradi.',
      uz_cyr:
        'Адабиёт дарсларида шахс эркинлиги, инсонпарварлик ва бадиий таҳлил кўникмаларини ривожлантиради.',
    },
  },
  'Uygʻonish (1922)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Choʻlponning ilk sheʼriy toʻplami — erk, maʼrifat va yangi zamon nafasi bilan yoʻgʻrilgan sheʼrlar.',
      uz_cyr:
        'Чўлпоннинг илк шеърий тўплами — эрк, маърифат ва янги замон нафаси билан йўғрилган шеърлар.',
    },
    keyIdeas: {
      uz_lat:
        '• Ona tilining goʻzalligi, yoshlarning ruhiy uygʻonishi va yurt sevgisi.',
      uz_cyr:
        '• Она тилининг гўзаллиги, ёшларнинг руҳий уйғониши ва юрт севгиси.',
    },
    pedagogicalValue: {
      uz_lat:
        'Ifodali oʻqish va badiiy estetik tarbiya uchun eng sara manbalardan biri.',
      uz_cyr:
        'Ифодали ўқиш ва бадиий эстетик тарбия учун энг сара манбалардан бири.',
    },
  },
  'Buloqlar (1923)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Tabiat, inson tuygʻulari va maʼnaviy poklikni kuylovchi lirik sheʼrlar toʻplami.',
      uz_cyr:
        'Табиат, инсон туйғулари ва маънавий покликни куйловчи лирик шеърлар тўплами.',
    },
    keyIdeas: {
      uz_lat:
        '• Tabiat bilan uygʻunlik va nozik qalb tarbiyasi.',
      uz_cyr:
        '• Табиат билан уйғунлик ва нозик қалб тарбияси.',
    },
    pedagogicalValue: {
      uz_lat:
        'Oʻquvchilarda estetik did va tabiatga mehr uygʻotadi.',
      uz_cyr:
        'Ўқувчиларда эстетик дид ва табиатга меҳр уйғотади.',
    },
  },
  'Tong sirlari (1926)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Falsafiy va ijtimoiy ruhdagi sheʼrlar majmuasi.',
      uz_cyr:
        'Фалсафий ва ижтимоий руҳдаги шеърлар мажмуаси.',
    },
    keyIdeas: {
      uz_lat:
        '• Kelajakka ishonch, izlanish va maʼnaviy komillikka intilish.',
      uz_cyr:
        '• Келажакка ишонч, изланиш ва маънавий комилликка интилиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Yuqori sinf oʻquvchilari bilan falsafiy mushohada darslarida oʻrganiladi.',
      uz_cyr:
        'Юқори синф ўқувчилари билан фалсафий мушоҳада дарсларида ўрганилади.',
    },
  },

  // 8. Hamza Hakimzoda Niyoziy
  'Yengil adabiyot (1914)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Boshlangʻich sinf oʻquvchilari uchun yozilgan sodda, ravon va tarbiyaviy sheʼrlar hamda hikoyalar darsligi.',
      uz_cyr:
        'Бошланғич синф ўқувчилари учун ёзилган содда, равон ва тарбиявий шеърлар ҳамда ҳикоялар дарслиги.',
    },
    keyIdeas: {
      uz_lat:
        '• Ilm olishga chaqiriq, odob-axloq va mehnatsevarlik.',
      uz_cyr:
        '• Илм олишга чақириқ, одоб-ахлоқ ва меҳнатсеварлик.',
    },
    pedagogicalValue: {
      uz_lat:
        'Kichik yoshdagi oʻquvchilar uchun sodda va qiziqarli oʻqish metodikasini koʻrsatadi.',
      uz_cyr:
        'Кичик ёшдаги ўқувчилар учун содда ва қизиқарли ўқиш методикасини кўрсатади.',
    },
  },
  'Qiroat kitobi (1915)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Maktab oʻquvchilari uchun ifodali oʻqish va nutq madaniyatini rivojlantiruvchi qoʻllanma.',
      uz_cyr:
        'Мактаб ўқувчилари учун ифодали ўқиш ва нутқ маданиятини ривожлантирувчи қўлланма.',
    },
    keyIdeas: {
      uz_lat:
        '• Matnni anglab oʻqish va hayotiy xulosa chiqarish.',
      uz_cyr:
        '• Матнни англаб ўқиш ва ҳаётий хулоса чиқариш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Boshlangʻich taʼlimda oʻqish savodxonligini oshirish uchun foydali.',
      uz_cyr:
        'Бошланғич таълимда ўқиш саводхонлигини ошириш учун фойдали.',
    },
  },
  'Milliy ashulalar (1916)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Maʼrifat, maktab va vatanparvarlik ruhidagi qoʻshiqlar toʻplami.',
      uz_cyr:
        'Маърифат, мактаб ва ватанпарварлик руҳидаги қўшиқлар тўплами.',
    },
    keyIdeas: {
      uz_lat:
        '• Musiqa va sheʼriyat orqali bolalarda ilmga muhabbat uygʻotish.',
      uz_cyr:
        '• Мусиқа ва шеърият орқали болаларда илмга муҳаббат уйғотиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Darslarda sanʼat va musiqadan integratsiyalashgan holda foydalanish namunasi.',
      uz_cyr:
        'Дарсларда санъат ва мусиқадан интеграциялашган ҳолда фойдаланиш намунаси.',
    },
  },
  'Boy ila xizmatchi (1918)': {
    externalUrl: 'https://ziyouz.com/kutubxona/category/45-jadidlar',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Ijtimoiy adolat va inson qadri haqidagi mashhur drama.',
      uz_cyr:
        'Ижтимоий адолат ва инсон қадри ҳақидаги машҳур драма.',
    },
    keyIdeas: {
      uz_lat:
        '• Haq-huquq, adolat va insoniy shaʼnni himoya qilish.',
      uz_cyr:
        '• Ҳақ-ҳуқуқ, адолат ва инсоний шаънни ҳимоя қилиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Adabiyot va huquq asoslari darslarida tahliliy muhokama uchun ishlatiladi.',
      uz_cyr:
        'Адабиёт ва ҳуқуқ асослари дарсларида таҳлилий муҳокама учун ишлатилади.',
    },
  },

  // 9. Sadriddin Ayniy
  'Tahzib us-sibyon (1909)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        '«Bolalar tarbiyasi» — Buxoro jadid maktablari uchun yaratilgan mashhur oʻqish va axloq darsligi.',
      uz_cyr:
        '«Болалар тарбияси» — Бухоро жадид мактаблари учун яратилган машҳур ўқиш ва ахлоқ дарслиги.',
    },
    keyIdeas: {
      uz_lat:
        '• Pokizalik, vaqtni tejash, ota-onani hurmat qilish, oʻqituvchiga odob va qizlar taʼlimi.',
      uz_cyr:
        '• Покизалик, вақтни тежаш, ота-онани ҳурмат қилиш, ўқитувчига одоб ва қизлар таълими.',
    },
    pedagogicalValue: {
      uz_lat:
        'Qisqa, hikmatli va kundalik hayotga yaqin matnlar orqali tarbiyalashning klassik namunasi.',
      uz_cyr:
        'Қисқа, ҳикматли ва кундалик ҳаётга яқин матнлар орқали тарбиялашнинг классик намунаси.',
    },
  },
  'Qizbola yoxud Xolida (1914)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Qiz bolalarning taʼlim olish huquqi va maʼrifatli boʻlishi jamiyat taraqqiyotiga xizmat qilishini koʻrsatuvchi asar.',
      uz_cyr:
        'Қиз болаларнинг таълим олиш ҳуқуқи ва маърифатли бўлиши жамият тараққиётига хизмат қилишини кўрсатувчи асар.',
    },
    keyIdeas: {
      uz_lat:
        '• Oʻqimishli ona — tarbiyali avlod va obod jamiyat poydevori.',
      uz_cyr:
        '• Ўқимишли она — тарбияли авлод ва обод жамият пойдевори.',
    },
    pedagogicalValue: {
      uz_lat:
        'Gender tengligi va qizlar taʼlimini ragʻbatlantirish mavzularida asosiy manba.',
      uz_cyr:
        'Гендер тенглиги ва қизлар таълимини рағбатлантириш мавзуларида асосий манба.',
    },
  },
  'Odina (1924)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Oddiy xalq vakilining hayot yoʻli va maʼrifatga intilishi haqidagi qissa.',
      uz_cyr:
        'Оддий халқ вакилининг ҳаёт йўли ва маърифатга интилиши ҳақидаги қисса.',
    },
    keyIdeas: {
      uz_lat:
        '• Mehnatkash insonning matonati va ilmga chanqoqligi.',
      uz_cyr:
        '• Меҳнаткаш инсоннинг матонати ва илмга чанқоқлиги.',
    },
    pedagogicalValue: {
      uz_lat:
        'Sabr-matonat va hayotiy qiyinchiliklarni yengish tarbiyasida ibrat.',
      uz_cyr:
        'Сабр-матонат ва ҳаётий қийинчиликларни енгиш тарбиясида ибрат.',
    },
  },
  'Esdaliklar (1949–1954)': {
    externalUrl: 'https://mutolaa.com/uz/book/eski-maktab',
    sourcePlatform: 'Mutolaa (Eski maktab)',
    summary: {
      uz_lat:
        '«Eski maktab» va oʻtmish taʼlim tizimi xotiralari — jadid maktablarining naqadar zarur boʻlganini koʻrsatuvchi tarixiy-memuar asar.',
      uz_cyr:
        '«Эски мактаб» ва ўтмиш таълим тизими хотиралари — жадид мактабларининг нақадар зарур бўлганини кўрсатувчи тарихий-мемуар асар.',
    },
    keyIdeas: {
      uz_lat:
        '• Jismoniy jazolash va quruq yodlashning zarari.\n• Yangi usul taʼlimining insonparvar mohiyati.',
      uz_cyr:
        '• Жисмоний жазолаш ва қуруқ ёдлашнинг зарари.\n• Янги усул таълимининг инсонпарвар моҳияти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Pedagogika tarixi va taʼlim islohotlari qiyosiy tahlilida bebaho manba.',
      uz_cyr:
        'Педагогика тарихи ва таълим ислоҳотлари қиёсий таҳлилида бебаҳо манба.',
    },
  },

  // 10. Ashurali Zohiriy
  'Imlo (1916)': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Oʻzbek adabiy tili imlosini tartibga solish va maktablarda toʻgʻri yozuvni oʻrgatish boʻyicha qoʻllanma.',
      uz_cyr:
        'Ўзбек адабий тили имлосини тартибга солиш ва мактабларда тўғри ёзувни ўргатиш бўйича қўлланма.',
    },
    keyIdeas: {
      uz_lat:
        '• Ona tili imlosining yagona qoidalari va savodxonlik madaniyati.',
      uz_cyr:
        '• Она тили имлосининг ягона қоидалари ва саводхонлик маданияти.',
    },
    pedagogicalValue: {
      uz_lat:
        'Ona tili darslarida imloviy savodxonlikni oshirish metodikasida muhim.',
      uz_cyr:
        'Она тили дарсларида имловий саводхонликни ошириш методикасида муҳим.',
    },
  },
  'Ruscha-oʻzbekcha mukammal lugʻat': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Ikki tilli lugʻatchilik va terminologiya rivojiga qoʻshilgan muhim ilmiy hissa.',
      uz_cyr:
        'Икки тилли луғатчилик ва терминология ривожига қўшилган муҳим илмий ҳисса.',
    },
    keyIdeas: {
      uz_lat:
        '• Ilmiy va zamonaviy tushunchalarni oʻzbek tilida aniq ifodalash.',
      uz_cyr:
        '• Илмий ва замонавий тушунчаларни ўзбек тилида аниқ ифодалаш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Tarjima va terminologik savodxonlikni oʻrgatishda namuna.',
      uz_cyr:
        'Таржима ва терминологик саводхонликни ўргатишда намуна.',
    },
  },
  'Oʻzbek adabiyoti va tili haqida maqolalar': {
    externalUrl: 'https://jadidlar.uz',
    sourcePlatform: 'Jadidlar.uz',
    summary: {
      uz_lat:
        'Ona tilini asrash, milliy matbuot va oʻqituvchilar malakasini oshirishga bagʻishlangan publitsistik maqolalar.',
      uz_cyr:
        'Она тилини асраш, миллий матбуот ва ўқитувчилар малакасини оширишга бағишланган публицистик мақолалар.',
    },
    keyIdeas: {
      uz_lat:
        '• Til sofligi — millat borligi kafolati.',
      uz_cyr:
        '• Тил софлиги — миллат борлиги кафолати.',
    },
    pedagogicalValue: {
      uz_lat:
        'Nutq madaniyati va pedagogik mahoratni oshirishda foydali.',
      uz_cyr:
        'Нутқ маданияти ва педагогик маҳоратни оширишда фойдали.',
    },
  },

  // 11. Usmon Nosir
  'Quyosh bilan suhbat (1932)': {
    externalUrl: 'https://n.ziyouz.com',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Yoshlik shijoati, yorugʻlik va kelajakka intilish ruhidagi ilk sheʼrlar toʻplami.',
      uz_cyr:
        'Ёшлик шижоати, ёруғлик ва келажакка интилиш руҳидаги илк шеърлар тўплами.',
    },
    keyIdeas: {
      uz_lat:
        '• Ilhom, mehnat va ezgulik sari intilish.',
      uz_cyr:
        '• Илҳом, меҳнат ва эзгулик сари интилиш.',
    },
    pedagogicalValue: {
      uz_lat:
        'Oʻquvchilarda ijodkorlik va hayotsevarlikni tarbiyalaydi.',
      uz_cyr:
        'Ўқувчиларда ижодкорлик ва ҳаётсеварликни тарбиялайди.',
    },
  },
  'Yurak (1935)': {
    externalUrl: 'https://n.ziyouz.com',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Insoniy tuygʻular, jasorat va soʻz sanʼati yuksakligini namoyon etuvchi sheʼriy toʻplam.',
      uz_cyr:
        'Инсоний туйғулар, жасорат ва сўз санъати юксаклигини намоён этувчи шеърий тўплам.',
    },
    keyIdeas: {
      uz_lat:
        '• Qalb pokligi va ijodiy masʼuliyat.',
      uz_cyr:
        '• Қалб поклиги ва ижодий масъулият.',
    },
    pedagogicalValue: {
      uz_lat:
        'Adabiyot darslarida sheʼriy tahlil va badiiy nutqni oʻstirishda qoʻllaniladi.',
      uz_cyr:
        'Адабиёт дарсларида шеърий таҳлил ва бадиий нутқни ўстиришда қўлланилади.',
    },
  },
  'Mehrim (1936)': {
    externalUrl: 'https://n.ziyouz.com',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Vatanga, insonga va hayotga boʻlgan samimiy mehrni tarannum etuvchi toʻplam.',
      uz_cyr:
        'Ватанга, инсонга ва ҳаётга бўлган самимий меҳрни тараннум этувчи тўплам.',
    },
    keyIdeas: {
      uz_lat:
        '• Samimiyat, mehr-oqibat va fidoyilik.',
      uz_cyr:
        '• Самимият, меҳр-оқибат ва фидойилик.',
    },
    pedagogicalValue: {
      uz_lat:
        'Maʼnaviy-axloqiy tarbiya va sheʼrxonlik kechalarida foydali.',
      uz_cyr:
        'Маънавий-ахлоқий тарбия ва шеърхонлик кечаларида фойдали.',
    },
  },
  'Naxshon (1935)': {
    externalUrl: 'https://n.ziyouz.com',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Tarixiy-dramatik doston — erkinlik, adolat va insoniylik gʻoyalari tarannumi.',
      uz_cyr:
        'Тарихий-драматик достон — эркинлик, адолат ва инсонийлик ғоялари тараннуми.',
    },
    keyIdeas: {
      uz_lat:
        '• Adolatsizlikka murosasizlik va jasorat.',
      uz_cyr:
        '• Адолатсизликка муросасизлик ва жасорат.',
    },
    pedagogicalValue: {
      uz_lat:
        'Epik asarlarni tahlil qilish va qahramonlik fazilatlarini oʻrganishda qoʻllaniladi.',
      uz_cyr:
        'Эпик асарларни таҳлил қилиш ва қаҳрамонлик фазилатларини ўрганишда қўлланилади.',
    },
  },
};

export function getMentorWorkPdfData(
  mentor: JadidMentor,
  work: LocalizedText,
  loc: (text: LocalizedText) => string
): PdfDocumentData {
  const detail = WORK_DETAILS_BY_TITLE[work.uz_lat];
  const mentorName = loc(mentor.name);
  const workTitle = loc(work);

  if (detail) {
    return {
      eyebrow: 'TAFAKKUR AI • JADID ASARLARI KUTUBXONASI (PDF)',
      title: workTitle,
      subtitle: `Muallif: ${mentorName} (${mentor.years}) • ${loc(mentor.birthPlace)}`,
      highlight: `«${loc(mentor.quote)}»`,
      externalUrl: detail.externalUrl,
      sourcePlatform: detail.sourcePlatform,
      sections: [
        {
          heading: 'Asar haqida qisqacha',
          body: loc(detail.summary),
        },
        {
          heading: 'Asosiy gʻoyalar va mazmuni',
          body: loc(detail.keyIdeas),
        },
        {
          heading: 'Zamonaviy pedagogik ahamiyati',
          body: loc(detail.pedagogicalValue),
        },
      ],
    };
  }

  return {
    eyebrow: 'TAFAKKUR AI • JADID ASARLARI KUTUBXONASI (PDF)',
    title: workTitle,
    subtitle: `Muallif: ${mentorName} (${mentor.years})`,
    highlight: `«${loc(mentor.quote)}»`,
    sections: [
      { heading: 'Asar va muallif haqida', body: loc(mentor.biography) },
      {
        heading: 'Asosiy pedagogik gʻoyalar',
        body: mentor.pedagogicalViews.map((v) => `• ${loc(v)}`).join('\n'),
      },
    ],
  };
}

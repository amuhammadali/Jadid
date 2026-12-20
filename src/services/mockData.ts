import {
  ConflictCase,
  JadidMentor,
  JadidValueItem,
  KnowledgeItem,
  SimulatorCase,
} from '../types';

export const MOCK_MENTORS: JadidMentor[] = [
  {
    id: 'avloniy',
    name: {
      uz_lat: 'Abdulla Avloniy',
      uz_cyr: 'Абдулла Авлоний',
    },
    years: '1878 – 1934',
    birthPlace: {
      uz_lat: 'Toshkent',
      uz_cyr: 'Тошкент',
    },
    specialty: {
      uz_lat: 'Pedagog, maʼrifatparvar, shoir',
      uz_cyr: 'Педагог, маърифатпарвар, шоир',
    },
    category: 'pedagog',
    initials: 'AA',
    accentColor: '#16203B',
    rating: 4.9,
    shortBio: {
      uz_lat: 'Oʻzbek pedagogikasi asoschilaridan biri, «Turkiy guliston yoxud axloq» asari muallifi.',
      uz_cyr: 'Ўзбек педагогикаси асосчиларидан бири, «Туркий гулистон ёхуд ахлоқ» асари муаллифи.',
    },
    biography: {
      uz_lat: 'Abdulla Avloniy 1878-yilda Toshkentning Mergancha mahallasida tugʻilgan. U yangi usul (usuli jadid) maktablari ochib, oʻzbek bolalari uchun ilk darsliklar — «Birinchi muallim», «Ikkinchi muallim», «Turkiy guliston yoxud axloq» asarlarini yaratgan. Uning «Tarbiya biz uchun yo hayot – yo mamot» degan fikri bugungi taʼlim tizimining ham asosiy shioriga aylangan.',
      uz_cyr: 'Абдулла Авлоний 1878 йилда Тошкентнинг Мерганча маҳалласида туғилган. У янги усул (усули жадид) мактаблари очиб, ўзбек болалари учун илк дарсликлар — «Биринчи муаллим», «Иккинчи муаллим», «Туркий гулистон ёхуд ахлоқ» асарларини яратган. Унинг «Тарбия биз учун ё ҳаёт – ё мамот» деган фикри бугунги таълим тизимининг ҳам асосий шиорига айланган.',
    },
    quote: {
      uz_lat: 'Tarbiya biz uchun yo hayot – yo mamot, yo najot – yo halokat, yo saodat – yo falokat masalasidir.',
      uz_cyr: 'Тарбия биз учун ё ҳаёт – ё мамот, ё нажот – ё ҳалокат, ё саодат – ё фалокат масаласидир.',
    },
    works: [
      { uz_lat: 'Turkiy guliston yoxud axloq (1913)', uz_cyr: 'Туркий гулистон ёхуд ахлоқ (1913)' },
      { uz_lat: 'Birinchi muallim (1909)', uz_cyr: 'Биринчи муаллим (1909)' },
      { uz_lat: 'Ikkinchi muallim (1912)', uz_cyr: 'Иккинчи муаллим (1912)' },
      { uz_lat: 'Maktab gulistoni (1915)', uz_cyr: 'Мактаб гулистони (1915)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Tarbiya badan tarbiyasi, fikr tarbiyasi va axloq tarbiyasidan iborat yaxlit jarayondir.',
        uz_cyr: 'Тарбия бадан тарбияси, фикр тарбияси ва ахлоқ тарбиясидан иборат яхлит жараёндир.',
      },
      {
        uz_lat: 'Muallim oʻzining axloqi, halolligi va mehribonligi bilan shogirdga oʻrnak boʻlishi shart.',
        uz_cyr: 'Муаллим ўзининг ахлоқи, ҳалоллиги ва меҳрибонлиги билан шогирдга ўрнак бўлиши шарт.',
      },
      {
        uz_lat: 'Oʻqitishda quruq yodlash emas, tushunish va hayotga tatbiq etish muhimdir.',
        uz_cyr: 'Ўқитишда қуруқ ёдлаш эмас, тушуниш ва ҳаётга татбиқ этиш муҳимдир.',
      },
    ],
  },
  {
    id: 'fitrat',
    name: {
      uz_lat: 'Abdurauf Fitrat',
      uz_cyr: 'Абдурауф Фитрат',
    },
    years: '1886 – 1938',
    birthPlace: {
      uz_lat: 'Buxoro',
      uz_cyr: 'Бухоро',
    },
    specialty: {
      uz_lat: 'Olim, adib, oila va tarbiya nazariyotchisi',
      uz_cyr: 'Олим, адиб, оила ва тарбия назариётчиси',
    },
    category: 'adib',
    initials: 'AF',
    accentColor: '#2A4365',
    rating: 4.9,
    shortBio: {
      uz_lat: '«Oila» asarida sogʻlom avlod, oilaviy tarbiya va aqliy kamolot masalalarini ilmiy asoslagan alloma.',
      uz_cyr: '«Оила» асарида соғлом авлод, оилавий тарбия ва ақлий камолот масалаларини илмий асослаган аллома.',
    },
    biography: {
      uz_lat: 'Abdurauf Fitrat 1886-yilda Buxoroda tugʻilgan. Istanbulda tahsil olgan va Turkiston jadidchilik harakatining yetakchi nazariyotchilaridan biriga aylangan. Uning «Oila», «Rahbari najot» asarlarida bola tarbiyasi, ota-ona va ustoz hamkorligi, tanqidiy tafakkur hamda milliy til ravnaqi chuqur yoritilgan.',
      uz_cyr: 'Абдурауф Фитрат 1886 йилда Бухорода туғилган. Истанбулда таҳсил олган ва Туркистон жадидчилик ҳаракатининг етакчи назариётчиларидан бирига айланган. Унинг «Оила», «Раҳбари нажот» асарларида бола тарбияси, ота-она ва устоз ҳамкорлиги, танқидий тафаккур ҳамда миллий тил равнақи чуқур ёритилган.',
    },
    quote: {
      uz_lat: 'Har bir millatning saodati va izzati, albatta, shu xalqning ichki intizomi va totuvligiga bogʻliqdir.',
      uz_cyr: 'Ҳар бир миллатнинг саодати ва иззати, албатта, шу халқнинг ички интизоми ва тотувлигига боғлиқдир.',
    },
    works: [
      { uz_lat: 'Oila (1914)', uz_cyr: 'Оила (1914)' },
      { uz_lat: 'Rahbari najot (1915)', uz_cyr: 'Раҳбари нажот (1915)' },
      { uz_lat: 'Munozara (1909)', uz_cyr: 'Мунозара (1909)' },
      { uz_lat: 'Oʻzbek adabiyoti namunalari (1928)', uz_cyr: 'Ўзбек адабиёти намуналари (1928)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Jismoniy, aqliy va axloqiy tarbiya oʻzaro uygʻun olib borilishi kerak.',
        uz_cyr: 'Жисмоний, ақлий ва ахлоқий тарбия ўзаро уйғун олиб борилиши керак.',
      },
      {
        uz_lat: 'Bola qoʻrquv bilan emas, qiziqish va mantiqiy savollar orqali oʻrganishi lozim.',
        uz_cyr: 'Бола қўрқув билан эмас, қизиқиш ва мантиқий саволлар орқали ўрганиши лозим.',
      },
      {
        uz_lat: 'Oila va maktab oʻrtasidagi uzviy hamkorlik tarbiya samarasini belgilaydi.',
        uz_cyr: 'Оила ва мактаб ўртасидаги узвий ҳамкорлик тарбия самарасини белгилайди.',
      },
    ],
  },
  {
    id: 'behbudiy',
    name: {
      uz_lat: 'Mahmudxoʻja Behbudiy',
      uz_cyr: 'Маҳмудхўжа Беҳбудий',
    },
    years: '1875 – 1919',
    birthPlace: {
      uz_lat: 'Samarqand',
      uz_cyr: 'Самарқанд',
    },
    specialty: {
      uz_lat: 'Turkiston jadidchiligi otasi, dramaturg, noshir',
      uz_cyr: 'Туркистон жадидчилиги отаси, драматург, ношир',
    },
    category: 'publitsist',
    initials: 'MB',
    accentColor: '#4A3423',
    rating: 5.0,
    shortBio: {
      uz_lat: '«Padarkush» dramasi va «Oyina» jurnali asoschisi, zamonaviy dunyoviy fanlar targʻibotchisi.',
      uz_cyr: '«Падаркуш» драмаси ва «Ойина» журнали асосчиси, замонавий дунёвий фанлар тарғиботчиси.',
    },
    biography: {
      uz_lat: 'Mahmudxoʻja Behbudiy 1875-yilda Samarqand yaqinidagi Baxshitepa qishlogʻida tugʻilgan. U Turkistonda yangi usul maktablari, kutubxonalar, teatr va matbuotning asoschilaridan biridir. Behbudiy yoshlarni nafaqat diniy, balki zamonaviy dunyoviy ilmlar va chet tillarini oʻrganishga daʼvat etgan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий 1875 йилда Самарқанд яқинидаги Бахшитепа қишлоғида туғилган. У Туркистонда янги усул мактаблари, кутубхоналар, театр ва матбуотнинг асосчиларидан биридир. Беҳбудий ёшларни нафақат диний, балки замонавий дунёвий илмлар ва чет тилларини ўрганишга даъват этган.',
    },
    quote: {
      uz_lat: 'Haq olinur, berilmas! Millatni maʼrifat va ilm qutqarur.',
      uz_cyr: 'Ҳақ олинур, берилмас! Миллатни маърифат ва илм қутқарур.',
    },
    works: [
      { uz_lat: 'Padarkush (1911)', uz_cyr: 'Падаркуш (1911)' },
      { uz_lat: 'Oyina jurnali (1913–1915)', uz_cyr: 'Ойина журнали (1913–1915)' },
      { uz_lat: 'Muntaxabi jugʻrofiyai umumiy', uz_cyr: 'Мунтахаби жуғрофияи умумий' },
      { uz_lat: 'Kitobatul-atfol', uz_cyr: 'Китобатул-атфол' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Zamonaviy taʼlimda ona tili bilan birga xorijiy tillarni bilish taraqqiyot garovidir.',
        uz_cyr: 'Замонавий таълимда она тили билан бирга хорижий тилларни билиш тараққиёт гаровидир.',
      },
      {
        uz_lat: 'Teatr va sanʼat — xalqni hamda oʻquvchilarni tarbiyalovchi ibratxona.',
        uz_cyr: 'Театр ва санъат — халқни ҳамда ўқувчиларни тарбияловчи ибратхона.',
      },
    ],
  },
  {
    id: 'munavvarqori',
    name: {
      uz_lat: 'Munavvarqori Abdurashidxonov',
      uz_cyr: 'Мунавварқори Абдурашидхонов',
    },
    years: '1878 – 1931',
    birthPlace: {
      uz_lat: 'Toshkent',
      uz_cyr: 'Тошкент',
    },
    specialty: {
      uz_lat: 'Taʼlim islohotchisi, darsliklar muallifi',
      uz_cyr: 'Таълим ислоҳотчиси, дарсликлар муаллифи',
    },
    category: 'pedagog',
    initials: 'MA',
    accentColor: '#1E4E4A',
    rating: 4.8,
    shortBio: {
      uz_lat: 'Toshkentda ilk usuli savtiya maktabini ochgan va «Adibi avval», «Adibi soniy» darsliklarini yozgan ustoz.',
      uz_cyr: 'Тошкентда илк усули савтия мактабини очган ва «Адиби аввал», «Адиби соний» дарсликларини ёзган устоз.',
    },
    biography: {
      uz_lat: 'Munavvarqori Abdurashidxonov 1878-yilda Toshkentda ziyoli oilada tugʻilgan. U 1901-yildayoq yangi usul maktabini ochib, tovush (savtiya) metodi asosida qisqa muddatda savod chiqarish tizimini yoʻlga qoʻygan. Oʻqituvchilar tayyorlash va maktab dasturlarini tizimlashtirishga ulkan hissa qoʻshgan.',
      uz_cyr: 'Мунавварқори Абдурашидхонов 1878 йилда Тошкентда зиёли оилада туғилган. У 1901 йилдаёқ янги усул мактабини очиб, товуш (савтия) методи асосида қисқа муддатда савод чиқариш тизимини йўлга қўйган. Ўқитувчилар тайёрлаш ва мактаб дастурларини тизимлаштиришга улкан ҳисса қўшган.',
    },
    quote: {
      uz_lat: 'Maktab — millatning yuragi, muallim esa uning jonidir.',
      uz_cyr: 'Мактаб — миллатнинг юраги, муаллим эса унинг жонидир.',
    },
    works: [
      { uz_lat: 'Adibi avval (1907)', uz_cyr: 'Адиби аввал (1907)' },
      { uz_lat: 'Adibi soniy (1907)', uz_cyr: 'Адиби соний (1907)' },
      { uz_lat: 'Yer yuzi (Jugʻrofiya)', uz_cyr: 'Ер юзи (Жуғрофия)' },
      { uz_lat: 'Tajvid (1911)', uz_cyr: 'Тажвид (1911)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Savod oʻrgatishda fonetik (usuli savtiya) yondashuv oʻquvchining vaqtini tejaydi.',
        uz_cyr: 'Савод ўргатишда фонетик (усули савтия) ёндашув ўқувчининг вақтини тежайди.',
      },
      {
        uz_lat: 'Darsliklar bolaning yosh xususiyatiga mos, sodda va tushunarli tilda yozilishi lozim.',
        uz_cyr: 'Дарсликлар боланинг ёш хусусиятига мос, содда ва тушунарли тилда ёзилиши лозим.',
      },
    ],
  },
  {
    id: 'ibrat',
    name: {
      uz_lat: 'Isʼhoqxon Ibrat',
      uz_cyr: 'Исҳоқхон Ибрат',
    },
    years: '1862 – 1937',
    birthPlace: {
      uz_lat: 'Toʻraqoʻrgʻon (Namangan)',
      uz_cyr: 'Тўрақўрғон (Наманган)',
    },
    specialty: {
      uz_lat: 'Tilshunos, tarixchi, matbaachi, poliglot',
      uz_cyr: 'Тилшунос, тарихчи, матбаачи, полиглот',
    },
    category: 'tilshunos',
    initials: 'II',
    accentColor: '#5B3A66',
    rating: 4.8,
    shortBio: {
      uz_lat: 'Olti tilda lugʻat tuzgan («Lugʻati sitta al-sina»), «Matbaai Isʼhoqiya» asoschisi va maʼrifatparvar.',
      uz_cyr: 'Олти тилда луғат тузган («Луғати ситта ал-сина»), «Матбааи Исҳоқия» асосчиси ва маърифатпарвар.',
    },
    biography: {
      uz_lat: 'Isʼhoqxon Toʻra Junaydullaxoʻja oʻgʻli Ibrat 1862-yilda Namangan yaqinidagi Toʻraqoʻrgʻon qishlogʻida tugʻilgan. Sharq va Yevropa mamlakatlariga sayohat qilib, arab, fors, turk, rus, hind va ingliz tillarini oʻrgangan. U qishlogʻida zamonaviy maktab, kutubxona va bosmaxona tashkil etgan.',
      uz_cyr: 'Исҳоқхон Тўра Жунайдуллахўжа ўғли Ибрат 1862 йилда Наманган яқинидаги Тўрақўрғон қишлоғида туғилган. Шарқ ва Европа мамлакатларига саёҳат қилиб, араб, форс, турк, рус, ҳинд ва инглиз тилларини ўрганган. У қишлоғида замонавий мактаб, кутубхона ва босмахона ташкил этган.',
    },
    quote: {
      uz_lat: 'Ilm-u maʼrifatning kaliti — tillarni bilish va kitobxonlikdir.',
      uz_cyr: 'Илм-у маърифатнинг калити — тилларни билиш ва китобхонликдир.',
    },
    works: [
      { uz_lat: 'Lugʻati sitta al-sina (1901)', uz_cyr: 'Луғати ситта ал-сина (1901)' },
      { uz_lat: 'Jomeʼ ul-xutut (1912)', uz_cyr: 'Жомеъ ул-хутут (1912)' },
      { uz_lat: 'Tarixi Fargʻona (1916)', uz_cyr: 'Тарихи Фарғона (1916)' },
      { uz_lat: 'Mezon uz-zamon', uz_cyr: 'Мезон уз-замон' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Koʻp tillilik oʻquvchining dunyoqarashini kengaytiradi va jahon ilmiga yoʻl ochadi.',
        uz_cyr: 'Кўп тиллилик ўқувчининг дунёқарашини кенгайтиради ва жаҳон илмига йўл очади.',
      },
      {
        uz_lat: 'Texnologiya va matbaa imkoniyatlaridan taʼlim sifatini oshirishda foydalanish zarur.',
        uz_cyr: 'Технология ва матбаа имкониятларидан таълим сифатини оширишда фойдаланиш зарур.',
      },
    ],
  },
  {
    id: 'qodiriy',
    name: {
      uz_lat: 'Abdulla Qodiriy',
      uz_cyr: 'Абдулла Қодирий',
    },
    years: '1894 – 1938',
    birthPlace: {
      uz_lat: 'Toshkent',
      uz_cyr: 'Тошкент',
    },
    specialty: {
      uz_lat: 'Oʻzbek romanchiligi asoschisi, adib, publitsist',
      uz_cyr: 'Ўзбек романчилиги асосчиси, адиб, публицист',
    },
    category: 'adib',
    initials: 'AQ',
    accentColor: '#3B2F4A',
    rating: 5.0,
    shortBio: {
      uz_lat: '«Oʻtkan kunlar» va «Mehrobdan chayon» romanlari muallifi, milliy uygʻonish va axloqiy poklik kuychisi.',
      uz_cyr: '«Ўткан кунлар» ва «Меҳробдан чаён» романлари муаллифи, миллий уйғониш ва ахлоқий поклик куйчиси.',
    },
    biography: {
      uz_lat: 'Abdulla Qodiriy (Julqunboy) 1894-yilda Toshkentda bogʻbon oilasida tugʻilgan. Eski maktab va rus-tuzem maktabida tahsil olgan. U «Mushtum» jurnalida hajviy asarlari bilan jamiyat illatlarini tanqid qilgan, «Oʻtkan kunlar» romani bilan esa oʻzbek adabiyotida yangi davrni boshlab bergan.',
      uz_cyr: 'Абдулла Қодирий (Жулқунбой) 1894 йилда Тошкентда боғбон оиласида туғилган. Эски мактаб ва рус-тузем мактабида таҳсил олган. У «Муштум» журналида ҳажвий асарлари билан жамият иллатларини танқид қилган, «Ўткан кунлар» романи билан эса ўзбек адабиётида янги даврни бошлаб берган.',
    },
    quote: {
      uz_lat: 'Moziyga qaytib ish koʻrish xayrlidir.',
      uz_cyr: 'Мозийга қайтиб иш кўриш хайрлидир.',
    },
    works: [
      { uz_lat: 'Oʻtkan kunlar (1925)', uz_cyr: 'Ўткан кунлар (1925)' },
      { uz_lat: 'Mehrobdan chayon (1929)', uz_cyr: 'Меҳробдан чаён (1929)' },
      { uz_lat: 'Obid ketmon (1934)', uz_cyr: 'Обид кетмон (1934)' },
      { uz_lat: 'Baxtsiz kuyov (1915)', uz_cyr: 'Бахтсиз куёв (1915)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Tarixiy xotira va ajdodlar tajribasini oʻrganmasdan kelajakni qurib boʻlmaydi.',
        uz_cyr: 'Тарихий хотира ва аждодлар тажрибасини ўрганмасдан келажакни қуриб бўлмайди.',
      },
      {
        uz_lat: 'Badiiy adabiyot yoshlarda yuksak did, halollik va insoniy tuygʻularni tarbiyalaydi.',
        uz_cyr: 'Бадиий адабиёт ёшларда юксак дид, ҳалоллик ва инсоний туйғуларни тарбиялайди.',
      },
    ],
  },
  {
    id: 'cholpon',
    name: {
      uz_lat: 'Abdulhamid Choʻlpon',
      uz_cyr: 'Абдулҳамид Чўлпон',
    },
    years: '1897 – 1938',
    birthPlace: {
      uz_lat: 'Andijon',
      uz_cyr: 'Андижон',
    },
    specialty: {
      uz_lat: 'Shoir, adib, dramaturg, tarjimon',
      uz_cyr: 'Шоир, адиб, драматург, таржимон',
    },
    category: 'adib',
    initials: 'AC',
    accentColor: '#1B4332',
    rating: 4.9,
    shortBio: {
      uz_lat: 'Yangi oʻzbek sheʼriyati asoschisi, «Kecha va kunduz» romani hamda erk va maʼrifat sheʼrlari muallifi.',
      uz_cyr: 'Янги ўзбек шеърияти асосчиси, «Кеча ва кундуз» романи ҳамда эрк ва маърифат шеърлари муаллифи.',
    },
    biography: {
      uz_lat: 'Abdulhamid Sulaymon oʻgʻli Choʻlpon 1897-yilda Andijonda tugʻilgan. U oʻzbek sheʼriyatini mazmun va shakl jihatidan yangilab, ozodlik, maʼrifat va inson qadri gʻoyalarini kuylagan. Shekspir, Pushkin va Tagor asarlarini mahorat bilan oʻzbek tiliga tarjima qilgan.',
      uz_cyr: 'Абдулҳамид Сулаймон ўғли Чўлпон 1897 йилда Андижонда туғилган. У ўзбек шеъриятини мазмун ва шакл жиҳатидан янгилаб, озодлик, маърифат ва инсон қадри ғояларини куйлаган. Шекспир, Пушкин ва Тагор асарларини маҳорат билан ўзбек тилига таржима қилган.',
    },
    quote: {
      uz_lat: 'Adabiyot yashasa — millat yashar.',
      uz_cyr: 'Адабиёт яшаса — миллат яшар.',
    },
    works: [
      { uz_lat: 'Uygʻonish (1922)', uz_cyr: 'Уйғониш (1922)' },
      { uz_lat: 'Buloqlar (1923)', uz_cyr: 'Булоқлар (1923)' },
      { uz_lat: 'Tong sirlari (1926)', uz_cyr: 'Тонг сирлари (1926)' },
      { uz_lat: 'Kecha va kunduz (1936)', uz_cyr: 'Кеча ва кундуз (1936)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Yoshlarda estetik did va ona tilining goʻzalligini his qilish koʻnikmasini shakllantirish zarur.',
        uz_cyr: 'Ёшларда эстетик дид ва она тилининг гўзаллигини ҳис қилиш кўникмасини шакллантириш зарур.',
      },
      {
        uz_lat: 'Jahon adabiyoti durdonalari bilan tanishish fikr ufqini kengaytiradi.',
        uz_cyr: 'Жаҳон адабиёти дурдоналари билан танишиш фикр уфқини кенгайтиради.',
      },
    ],
  },
  {
    id: 'hamza',
    name: {
      uz_lat: 'Hamza Hakimzoda Niyoziy',
      uz_cyr: 'Ҳамза Ҳакимзода Ниёзий',
    },
    years: '1889 – 1929',
    birthPlace: {
      uz_lat: 'Qoʻqon',
      uz_cyr: 'Қўқон',
    },
    specialty: {
      uz_lat: 'Pedagog, shoir, dramaturg, darsliklar muallifi',
      uz_cyr: 'Педагог, шоир, драматург, дарсликлар муаллифи',
    },
    category: 'pedagog',
    initials: 'HH',
    accentColor: '#7C2D12',
    rating: 4.8,
    shortBio: {
      uz_lat: 'Qoʻqon va Margʻilonda bepul yangi usul maktablari ochgan, «Yengil adabiyot» va «Qiroat kitobi» muallifi.',
      uz_cyr: 'Қўқон ва Марғилонда бепул янги усул мактаблари очган, «Енгил адабиёт» ва «Қироат китоби» муаллифи.',
    },
    biography: {
      uz_lat: 'Hamza Hakimzoda Niyoziy 1889-yilda Qoʻqonda tabib oilasida tugʻilgan. U kambagʻal bolalari uchun bepul maktablar tashkil etib, boshlangʻich sinflar uchun «Yengil adabiyot», «Oʻqish kitobi», «Qiroat kitobi» kabi amaliy darsliklarni yozgan.',
      uz_cyr: 'Ҳамза Ҳакимзода Ниёзий 1889 йилда Қўқонда табиб оиласида туғилган. У камбағал болалари учун бепул мактаблар ташкил этиб, бошланғич синфлар учун «Енгил адабиёт», «Ўқиш китоби», «Қироат китоби» каби амалий дарсликларни ёзган.',
    },
    quote: {
      uz_lat: 'Ilm istasang, avval odob va gʻayratni mahkam tut.',
      uz_cyr: 'Илм истасанг, аввал одоб ва ғайратни маҳкам тут.',
    },
    works: [
      { uz_lat: 'Yengil adabiyot (1914)', uz_cyr: 'Енгил адабиёт (1914)' },
      { uz_lat: 'Qiroat kitobi (1915)', uz_cyr: 'Қироат китоби (1915)' },
      { uz_lat: 'Milliy ashulalar (1916)', uz_cyr: 'Миллий ашулалар (1916)' },
      { uz_lat: 'Boy ila xizmatchi (1918)', uz_cyr: 'Бой ила хизматчи (1918)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Taʼlim barcha ijtimoiy qatlam bolalari uchun ochiq va tushunarli boʻlishi shart.',
        uz_cyr: 'Таълим барча ижтимоий қатлам болалари учун очиқ ва тушунарли бўлиши шарт.',
      },
      {
        uz_lat: 'Musiqa va badiiy oʻqish bolalarda ilmga muhabbat uygʻotadi.',
        uz_cyr: 'Мусиқа ва бадиий ўқиш болаларда илмга муҳаббат уйғотади.',
      },
    ],
  },
  {
    id: 'ayniy',
    name: {
      uz_lat: 'Sadriddin Ayniy',
      uz_cyr: 'Садриддин Айний',
    },
    years: '1878 – 1954',
    birthPlace: {
      uz_lat: 'Buxoro (Gʻijduvon)',
      uz_cyr: 'Бухоро (Ғиждувон)',
    },
    specialty: {
      uz_lat: 'Alloma, pedagog, adib, darsliklar muallifi',
      uz_cyr: 'Аллома, педагог, адиб, дарсликлар муаллифи',
    },
    category: 'pedagog',
    initials: 'SA',
    accentColor: '#1E3A5F',
    rating: 4.9,
    shortBio: {
      uz_lat: '«Tahzib us-sibyon» («Bolalar tarbiyasi») darsligi muallifi, Buxoro jadid maktablarining faol tashkilotchisi.',
      uz_cyr: '«Таҳзиб ус-сибён» («Болалар тарбияси») дарслиги муаллифи, Бухоро жадид мактабларининг фаол ташкилотчиси.',
    },
    biography: {
      uz_lat: 'Sadriddin Ayniy 1878-yilda Buxoro amirligining Soktare qishlogʻida tugʻilgan. U jadid maktablari uchun «Tahzib us-sibyon» nomli mashhur tarbiya va oʻqish darsligini yaratgan, oʻzbek va tojik adabiyotshunosligi rivojiga beqiyos hissa qoʻshgan.',
      uz_cyr: 'Садриддин Айний 1878 йилда Бухоро амирлигининг Соктаре қишлоғида туғилган. У жадид мактаблари учун «Таҳзиб ус-сибён» номли машҳур тарбия ва ўқиш дарслигини яратган, ўзбек ва тожик адабиётшунослиги ривожига беқиёс ҳисса қўшган.',
    },
    quote: {
      uz_lat: 'Kitob — insonni kamolotga yetaklovchi eng sodiq ustozdir.',
      uz_cyr: 'Китоб — инсонни камолотга етакловчи энг содиқ устоздир.',
    },
    works: [
      { uz_lat: 'Tahzib us-sibyon (1909)', uz_cyr: 'Таҳзиб ус-сибён (1909)' },
      { uz_lat: 'Qizbola yoxud Xolida (1914)', uz_cyr: 'Қизбола ёхуд Холида (1914)' },
      { uz_lat: 'Odina (1924)', uz_cyr: 'Одина (1924)' },
      { uz_lat: 'Esdaliklar (1949–1954)', uz_cyr: 'Эсдаликлар (1949–1954)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Bolalar uchun yozilgan matnlar qisqa, hikmatli va kundalik hayotga yaqin boʻlishi lozim.',
        uz_cyr: 'Болалар учун ёзилган матнлар қисқа, ҳикматли ва кундалик ҳаётга яқин бўлиши лозим.',
      },
      {
        uz_lat: 'Qiz bolalarning taʼlim olishi jamiyat taraqqiyotining asosiy shartidir.',
        uz_cyr: 'Қиз болаларнинг таълим олиши жамият тараққиётининг асосий шартидир.',
      },
    ],
  },
  {
    id: 'zohiriy',
    name: {
      uz_lat: 'Ashurali Zohiriy',
      uz_cyr: 'Ашурали Зоҳирий',
    },
    years: '1885 – 1937',
    birthPlace: {
      uz_lat: 'Qoʻqon',
      uz_cyr: 'Қўқон',
    },
    specialty: {
      uz_lat: 'Tilshunos, pedagog, jurnalist, lugʻatshunos',
      uz_cyr: 'Тилшунос, педагог, журналист, луғатшунос',
    },
    category: 'tilshunos',
    initials: 'AZ',
    accentColor: '#3F4E4F',
    rating: 4.8,
    shortBio: {
      uz_lat: '«Imlo» va «Ruscha-oʻzbekcha mukammal lugʻat» muallifi, oʻqituvchilar tayyorlash kurslari tashkilotchisi.',
      uz_cyr: '«Имло» ва «Русча-ўзбекча мукаммал луғат» муаллифи, ўқитувчилар тайёрлаш курслари ташкилотчиси.',
    },
    biography: {
      uz_lat: 'Ashurali Zohiriy 1885-yilda Qoʻqon yaqinidagi Oyim qishlogʻida tugʻilgan. U yangi usul maktablarida dars berib, oʻzbek tili imlosi, grammatikasi va oʻqitish metodikasiga oid koʻplab ilmiy maqolalar hamda lugʻatlar yaratgan.',
      uz_cyr: 'Ашурали Зоҳирий 1885 йилда Қўқон яқинидаги Ойим қишлоғида туғилган. У янги усул мактабларида дарс бериб, ўзбек тили имлоси, грамматикаси ва ўқитиш методикасига оид кўплаб илмий мақолалар ҳамда луғатлар яратган.',
    },
    quote: {
      uz_lat: 'Millatning borligi va taraqqiyoti uning ona tili sofligi va taʼlimiga bogʻliqdir.',
      uz_cyr: 'Миллатнинг борлиги ва тараққиёти унинг она тили софлиги ва таълимига боғлиқдир.',
    },
    works: [
      { uz_lat: 'Imlo (1916)', uz_cyr: 'Имло (1916)' },
      { uz_lat: 'Ruscha-oʻzbekcha mukammal lugʻat', uz_cyr: 'Русча-ўзбекча мукаммал луғат' },
      { uz_lat: 'Oʻzbek adabiyoti va tili haqida maqolalar', uz_cyr: 'Ўзбек адабиёти ва тили ҳақида мақолалар' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Ona tili imlosini puxta oʻrgatish barcha boshqa fanlarni oʻzlashtirishning poydevoridir.',
        uz_cyr: 'Она тили имлосини пухта ўргатиш барча бошқа фанларни ўзлаштиришнинг пойдеворидир.',
      },
      {
        uz_lat: 'Muallimlar malakasini muntazam oshirib borish taʼlim sifatini belgilaydi.',
        uz_cyr: 'Муаллимлар малакасини мунтазам ошириб бориш таълим сифатини белгилайди.',
      },
    ],
  },
  {
    id: 'usmonnosir',
    name: {
      uz_lat: 'Usmon Nosir',
      uz_cyr: 'Усмон Носир',
    },
    years: '1912 – 1944',
    birthPlace: {
      uz_lat: 'Namangan',
      uz_cyr: 'Наманган',
    },
    specialty: {
      uz_lat: 'Shoir, dramaturg, tarjimon',
      uz_cyr: 'Шоир, драматург, таржимон',
    },
    category: 'adib',
    initials: 'UN',
    accentColor: '#581C87',
    rating: 4.9,
    shortBio: {
      uz_lat: 'Joʻshqin sheʼriyat ustasi, yoshlar tafakkurini uygʻotuvchi asarlar va «Bogʻchasaroy fontani» tarjimoni.',
      uz_cyr: 'Жўшқин шеърият устаси, ёшлар тафаккурини уйғотувчи асарлар ва «Боғчасарой фонтани» таржимони.',
    },
    biography: {
      uz_lat: 'Usmon Nosir 1912-yilda Namanganda tugʻilgan. U yoshligidan sheʼriyat va tarjimaga qiziqib, «Quyosh bilan suhbat», «Yurak», «Mehrim» toʻplamlari bilan oʻzbek adabiyotida yorqin iz qoldirgan.',
      uz_cyr: 'Усмон Носир 1912 йилда Наманганда туғилган. У ёшлигидан шеърият ва таржимага қизиқиб, «Қуёш билан суҳбат», «Юрак», «Меҳрим» тўпламлари билан ўзбек адабиётида ёрқин из қолдирган.',
    },
    quote: {
      uz_lat: 'Ilhom va mehnat birlashgan joyda haqiqiy ijod tugʻiladi.',
      uz_cyr: 'Илҳом ва меҳнат бирлашган жойда ҳақиқий ижод туғилади.',
    },
    works: [
      { uz_lat: 'Quyosh bilan suhbat (1932)', uz_cyr: 'Қуёш билан суҳбат (1932)' },
      { uz_lat: 'Yurak (1935)', uz_cyr: 'Юрак (1935)' },
      { uz_lat: 'Mehrim (1936)', uz_cyr: 'Меҳрим (1936)' },
      { uz_lat: 'Naxshon (1935)', uz_cyr: 'Нахшон (1935)' },
    ],
    pedagogicalViews: [
      {
        uz_lat: 'Yosh avlodda ijodkorlik, jasorat va soʻzga masʼuliyat hissini tarbiyalash lozim.',
        uz_cyr: 'Ёш авлодда ижодкорлик, жасорат ва сўзга масъулият ҳиссини тарбиялаш лозим.',
      },
    ],
  },
];

export const MOCK_SIMULATOR_CASES: SimulatorCase[] = [
  {
    id: 'sim-1',
    title: {
      uz_lat: 'Passiv oʻquvchini darsga jalb qilish',
      uz_cyr: 'Пассив ўқувчини дарсга жалб қилиш',
    },
    category: {
      uz_lat: 'Sinf boshqaruvi',
      uz_cyr: 'Синф бошқаруви',
    },
    difficulty: 'medium',
    mentorId: 'avloniy',
    situation: {
      uz_lat: '7-sinf oʻquvchisi Sardor darslarda doimiy ravishda oxirgi partada jim oʻtiradi, savollarga javob bermaydi, lekin daftarga chiroyli rasmlar chizib oʻtiradi. Sinfdoshlari uni «dangasa» deb masxara qila boshladi. Qanday yoʻl tutasiz?',
      uz_cyr: '7-синф ўқувчиси Сардор дарсларда доимий равишда охирги партада жим ўтиради, саволларга жавоб бермайди, лекин дафтарга чиройли расмлар чизиб ўтиради. Синфдошлари уни «дангаса» деб масхара қила бошлади. Қандай йўл тутасиз?',
    },
    options: [
      {
        id: 'opt-1',
        text: {
          uz_lat: 'Sinf oldida qattiq tanbeh berib, daftarni olib qoʻyish va ota-onasini chaqirish.',
          uz_cyr: 'Синф олдида қаттиқ танбеҳ бериб, дафтарни олиб қўйиш ва ота-онасини чақириш.',
        },
        isOptimal: false,
        score: 35,
        analysis: {
          uz_lat: 'Ommaviy tanbeh oʻquvchining oʻziga boʻlgan ishonchini yanada pasaytiradi va sinfdoshlarining masxarasini kuchaytiradi.',
          uz_cyr: 'Оммавий танбеҳ ўқувчининг ўзига бўлган ишончини янада пасайтиради ва синфдошларининг масхарасини кучайтиради.',
        },
        recommendation: {
          uz_lat: 'Abdulla Avloniy taʼkidlaganidek, bola qalbiga qoʻrquv emas, mehr va ragʻbat bilan kirish lozim.',
          uz_cyr: 'Абдулла Авлоний таъкидлаганидек, бола қалбига қўрқув эмас, меҳр ва рағбат билан кириш лозим.',
        },
      },
      {
        id: 'opt-2',
        text: {
          uz_lat: 'Darsdan soʻng yakka suhbatlashib, uning rasm chizish qobiliyatini dars mavzusiga oid vizual loyihaga yoʻnaltirish.',
          uz_cyr: 'Дарсдан сўнг якка суҳбатлашиб, унинг расм чизиш қобилиятини дарс мавзусига оид визуал лойиҳага йўналтириш.',
        },
        isOptimal: true,
        score: 96,
        analysis: {
          uz_lat: 'Aʼlo tanlov! Siz oʻquvchining kuchli tomonini (vizual fikrlash) aniqladingiz va uni jamoaviy eʼtirofga olib chiqdingiz.',
          uz_cyr: 'Аъло танлов! Сиз ўқувчининг кучли томонини (визуал фикрлаш) аниқладингиз ва уни жамоавий эътирофга олиб чиқдингиз.',
        },
        recommendation: {
          uz_lat: 'Keyingi darsda Sardorga guruh posterini tayyorlash vazifasini bering va natijasini sinf oldida ijobiy baholang.',
          uz_cyr: 'Кейинги дарсда Сардорга гуруҳ постерини тайёрлаш вазифасини беринг ва натижасини синф олдида ижобий баҳоланг.',
        },
      },
      {
        id: 'opt-3',
        text: {
          uz_lat: 'Eʼtibor bermaslik, chunki u boshqalarga xalaqit bermayapti.',
          uz_cyr: 'Эътибор бермаслик, чунки у бошқаларга халақит бермаяпти.',
        },
        isOptimal: false,
        score: 45,
        analysis: {
          uz_lat: 'Beparvolik oʻquvchining iqtidori soʻnishiga va jamoadan ajralib qolishiga olib keladi.',
          uz_cyr: 'Бепарволик ўқувчининг иқтидори сўнишига ва жамоадан ажралиб қолишига олиб келади.',
        },
        recommendation: {
          uz_lat: 'Har bir oʻquvchining yashirin isteʼdodini kashf etish muallimning asosiy burchidir.',
          uz_cyr: 'Ҳар бир ўқувчининг яширин истеъдодини кашф этиш муаллимнинг асосий бурчидир.',
        },
      },
    ],
  },
  {
    id: 'sim-2',
    title: {
      uz_lat: 'Yodlashdan tanqidiy fikrlashga oʻtish',
      uz_cyr: 'Ёдлашдан танқидий фикрлашга ўтиш',
    },
    category: {
      uz_lat: 'Dars metodikasi',
      uz_cyr: 'Дарс методикаси',
    },
    difficulty: 'easy',
    mentorId: 'fitrat',
    situation: {
      uz_lat: 'Oʻquvchilar tarixiy mavzuni darslikdan soʻzma-soʻz yodlab aytib berishmoqda, ammo «Nega bu voqea sodir boʻldi?» degan savolga javob bera olishmayapti.',
      uz_cyr: 'Ўқувчилар тарихий мавзуни дарсликдан сўзма-сўз ёдлаб айтиб беришмоқда, аммо «Нега бу воқеа содир бўлди?» деган саволга жавоб бера олишмаяпти.',
    },
    options: [
      {
        id: 'opt-1',
        text: {
          uz_lat: 'Yodlab kelganlar uchun ham yuqori baho qoʻyaverish, chunki ular harakat qilgan.',
          uz_cyr: 'Ёдлаб келганлар учун ҳам юқори баҳо қўявериш, чунки улар ҳаракат қилган.',
        },
        isOptimal: false,
        score: 50,
        analysis: {
          uz_lat: 'Bu yondashuv mexanik yodlashni ragʻbatlantiradi va tahliliy fikrlashni rivojlantirmaydi.',
          uz_cyr: 'Бу ёндашув механик ёдлашни рағбатлантиради ва таҳлилий фикрлашни ривожлантирмайди.',
        },
        recommendation: {
          uz_lat: 'Abdurauf Fitrat quruq yodlashni tanqid qilib, sabab-oqibatni anglashni ustuvor qoʻygan.',
          uz_cyr: 'Абдурауф Фитрат қуруқ ёдлашни танқид қилиб, сабаб-оқибатни англашни устувор қўйган.',
        },
      },
      {
        id: 'opt-2',
        text: {
          uz_lat: 'Darsda «Munozara» usulini qoʻllab, oʻquvchilarni ikki guruhga boʻlish va dalil keltirishni soʻrash.',
          uz_cyr: 'Дарсда «Мунозара» усулини қўллаб, ўқувчиларни икки гуруҳга бўлиш ва далил келтиришни сўраш.',
        },
        isOptimal: true,
        score: 98,
        analysis: {
          uz_lat: 'Ajoyib yechim! Munozara va dalillash oʻquvchilarda mustaqil tafakkurni shakllantiradi.',
          uz_cyr: 'Ажойиб ечим! Мунозара ва далиллаш ўқувчиларда мустақил тафаккурни шакллантиради.',
        },
        recommendation: {
          uz_lat: 'Har bir darsda kamida 10 daqiqa «Nima uchun?» va «Agar shunday boʻlganda-chi?» savollariga ajrating.',
          uz_cyr: 'Ҳар бир дарсда камида 10 дақиқа «Нима учун?» ва «Агар шундай бўлганда-чи?» саволларига ажратинг.',
        },
      },
    ],
  },
];

export const MOCK_CONFLICT_CASES: ConflictCase[] = [
  {
    id: 'conf-1',
    title: {
      uz_lat: 'Ota-ona va oʻqituvchi oʻrtasidagi baho nizosi',
      uz_cyr: 'Ота-она ва ўқитувчи ўртасидаги баҳо низоси',
    },
    parties: {
      uz_lat: 'Ona va Sinf rahbari',
      uz_cyr: 'Она ва Синф раҳбари',
    },
    escalationLevel: 'yuqori',
    context: {
      uz_lat: 'Chorak yakunida oʻquvchining onasi maktabga gʻazab bilan kelib, farzandiga «3» qoʻyilganini adolatsizlik deb daʼvo qilmoqda va rahbariyatga shikoyat qilish bilan tahdid qilmoqda.',
      uz_cyr: 'Чорак якунида ўқувчининг онаси мактабга ғазаб билан келиб, фарзандига «3» қўйилганини адолатсизлик деб даъво қилмоқда ва раҳбариятга шикоят қилиш билан таҳдид қилмоқда.',
    },
    options: [
      {
        id: 'c-opt-1',
        text: {
          uz_lat: 'Hissiyotga berilib, onaga farzandi dars qilmasligini keskin ohangda aytish.',
          uz_cyr: 'Ҳиссиётга берилиб, онага фарзанди дарс қилмаслигини кескин оҳангда айтиш.',
        },
        approach: {
          uz_lat: 'Konfrontatsion yondashuv',
          uz_cyr: 'Конфронтацион ёндашув',
        },
        effectivenessScore: 25,
        outcome: {
          uz_lat: 'Nizo yanada avj oladi, ota-ona va maktab oʻrtasidagi ishonch buziladi.',
          uz_cyr: 'Низо янада авж олади, ота-она ва мактаб ўртасидаги ишонч бузилади.',
        },
        jadidPrinciple: {
          uz_lat: 'Abdulla Avloniy: «Gʻazab aqlning dushmanidir, muallim sabr va hilm bilan ziynatlanmogʻi lozim».',
          uz_cyr: 'Абдулла Авлоний: «Ғазаб ақлнинг душманидир, муаллим сабр ва ҳилм билан зийнатланмоғи лозим».',
        },
      },
      {
        id: 'c-opt-2',
        text: {
          uz_lat: 'Xotirjamlik bilan tinglash, oʻquvchining yozma ishlari va mezonlarini koʻrsatib, keyingi chorakda qoʻshimcha reja taklif qilish.',
          uz_cyr: 'Хотиржамлик билан тинглаш, ўқувчининг ёзма ишлари ва мезонларини кўрсатиб, кейинги чоракда қўшимча режа таклиф қилиш.',
        },
        approach: {
          uz_lat: 'Hamkorlik va shaffoflik',
          uz_cyr: 'Ҳамкорлик ва шаффофлик',
        },
        effectivenessScore: 95,
        outcome: {
          uz_lat: 'Ona aniq dalillarni koʻrib tinchlanadi va farzandi bilan uyda ishlashga rozi boʻladi.',
          uz_cyr: 'Она аниқ далилларни кўриб тинчланади ва фарзанди билан уйда ишлашга рози бўлади.',
        },
        jadidPrinciple: {
          uz_lat: 'Abdurauf Fitrat: «Ota-ona va maktab bir maqsad yoʻlida ittifoqdosh boʻlsagina natija boʻladi».',
          uz_cyr: 'Абдурауф Фитрат: «Ота-она ва мактаб бир мақсад йўлида иттифоқдош бўлсагина натижа бўлади».',
        },
      },
    ],
  },
  {
    id: 'conf-2',
    title: {
      uz_lat: 'Sinfdagi ikki yetakchi oʻquvchi raqobati',
      uz_cyr: 'Синфдаги икки етакчи ўқувчи рақобати',
    },
    parties: {
      uz_lat: 'Ikki nafar 9-sinf oʻquvchisi',
      uz_cyr: 'Икки нафар 9-синф ўқувчиси',
    },
    escalationLevel: 'orta',
    context: {
      uz_lat: 'Jamoaviy loyiha vaqtida ikki aʼlochi oʻquvchi sardorlik talashib, guruhni ikkiga boʻlib qoʻydi va ish toʻxtab qoldi.',
      uz_cyr: 'Жамоавий лойиҳа вақтида икки аълочи ўқувчи сардорлик талашиб, гуруҳни иккига бўлиб қўйди ва иш тўхтаб қолди.',
    },
    options: [
      {
        id: 'c-opt-3',
        text: {
          uz_lat: 'Ikkalasini ham vazifadan chetlatib, loyihani oʻzingiz taqsimlash.',
          uz_cyr: 'Иккаласини ҳам вазифадан четлатиб, лойиҳани ўзингиз тақсимлаш.',
        },
        approach: {
          uz_lat: 'Avtoritar yechim',
          uz_cyr: 'Авторитар ечим',
        },
        effectivenessScore: 45,
        outcome: {
          uz_lat: 'Muammo vaqtincha bosiladi, lekin oʻquvchilarda tashabbuskorlik soʻnadi.',
          uz_cyr: 'Муаммо вақтинча босилади, лекин ўқувчиларда ташаббускорлик сўнади.',
        },
        jadidPrinciple: {
          uz_lat: 'Mahmudxoʻja Behbudiy: «Millat yoshlari mustaqil fikr va tashabbusga oʻrgatilishi kerak».',
          uz_cyr: 'Маҳмудхўжа Беҳбудий: «Миллат ёшлари мустақил фикр ва ташаббусга ўргатилиши керак».',
        },
      },
      {
        id: 'c-opt-4',
        text: {
          uz_lat: 'Loyihada ikki teng ahamiyatli yoʻnalish (tadqiqot va taqdimot) ajratib, har biriga alohida masʼuliyat berish.',
          uz_cyr: 'Лойиҳада икки тенг аҳамиятли йўналиш (тадқиқот ва тақдимот) ажратиб, ҳар бирига алоҳида масъулият бериш.',
        },
        approach: {
          uz_lat: 'Konstruktiv mediatsiya',
          uz_cyr: 'Конструктив медиация',
        },
        effectivenessScore: 94,
        outcome: {
          uz_lat: 'Raqobat sogʻlom hamkorlikka aylanadi va loyiha yuqori saviyada yakunlanadi.',
          uz_cyr: 'Рақобат соғлом ҳамкорликка айланади ва лойиҳа юқори савияда якунланади.',
        },
        jadidPrinciple: {
          uz_lat: 'Abdurauf Fitrat: «Totuvlik va vazifalar taqsimoti har qanday ishning barakasidir».',
          uz_cyr: 'Абдурауф Фитрат: «Тотувлик ва вазифалар тақсимоти ҳар қандай ишнинг баракасидир».',
        },
      },
    ],
  },
];

export const MOCK_VALUES: JadidValueItem[] = [
  {
    id: 'val-1',
    slug: 'vatanparvarlik',
    title: { uz_lat: 'Vatanparvarlik', uz_cyr: 'Ватанпарварлик' },
    subtitle: {
      uz_lat: 'Yurt ravnaqi yoʻlidagi fidoyilik',
      uz_cyr: 'Юрт равнақи йўлидаги фидойилик',
    },
    icon: 'flag-outline',
    color: '#1E3A8A',
    definition: {
      uz_lat: 'Vatanparvarlik — faqat shior aytish emas, balki halol mehnat, ilm egallash va jamiyatga foyda keltirish orqali yurt ravnaqiga hissa qoʻshishdir.',
      uz_cyr: 'Ватанпарварлик — фақат шиор айтиш эмас, балки ҳалол меҳнат, илм эгаллаш ва жамиятга фойда келтириш орқали юрт равнақига ҳисса қўшишдир.',
    },
    historicalRoot: {
      uz_lat: 'Jadidlar vatan ozodligi va taraqqiyotini birinchi navbatda zamonaviy maktablar ochish va milliy kadrlar yetishtirishda koʻrganlar.',
      uz_cyr: 'Жадидлар ватан озодлиги ва тараққиётини биринчи навбатда замонавий мактаблар очиш ва миллий кадрлар етиштиришда кўрганлар.',
    },
    mentorQuote: {
      author: { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      text: {
        uz_lat: 'Vatanni sevmoq iymondandir. Har bir kishi oʻz yurtining ilm-u fani uchun xizmat qilmogʻi shart.',
        uz_cyr: 'Ватанни севмоқ иймондандир. Ҳар бир киши ўз юртининг илм-у фани учун хизмат қилмоғи шарт.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Mahalliy tarix va allomalar merosiga oid kichik tadqiqot loyihalari tashkil etish.',
        uz_cyr: 'Маҳаллий тарих ва алломалар меросига оид кичик тадқиқот лойиҳалари ташкил этиш.',
      },
      {
        uz_lat: 'Maktab hududini obodonlashtirish va ekologik aksiyalar oʻtkazish.',
        uz_cyr: 'Мактаб ҳудудини ободонлаштириш ва экологик акциялар ўтказиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Bugungi darsingizda oʻquvchilarga yurtga daxldorlik tuygʻusini qaysi amaliy misol orqali koʻrsata olasiz?',
      uz_cyr: 'Бугунги дарсингизда ўқувчиларга юртга дахлдорлик туйғусини қайси амалий мисол орқали кўрсата оласиз?',
    },
  },
  {
    id: 'val-2',
    slug: 'halollik',
    title: { uz_lat: 'Halollik', uz_cyr: 'Ҳалоллик' },
    subtitle: {
      uz_lat: 'Soʻz va amal birligi',
      uz_cyr: 'Сўз ва амал бирлиги',
    },
    icon: 'shield-checkmark-outline',
    color: '#15803D',
    definition: {
      uz_lat: 'Halollik — taʼlim jarayonida adolatli baholash, akademik poklik, vaʼdaga vafo va vijdon amriga sodiqlikdir.',
      uz_cyr: 'Ҳалоллик — таълим жараёнида адолатли баҳолаш, академик поклик, ваъдага вафо ва виждон амрига содиқликдир.',
    },
    historicalRoot: {
      uz_lat: 'Jadid mutafakkirlari jamiyatdagi barcha illatlarning ildizini yolgʻon va xiyonatda koʻrib, bolalikdan toʻgʻrilikni singdirishni talab qilganlar.',
      uz_cyr: 'Жадид мутафаккирлари жамиятдаги барча иллатларнинг илдизини ёлғон ва хиёнатда кўриб, болаликдан тўғриликни сингдиришни талаб қилганлар.',
    },
    mentorQuote: {
      author: { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      text: {
        uz_lat: 'Toʻgʻrilik va rostgoʻylik insonning eng goʻzal bezagidir.',
        uz_cyr: 'Тўғрилик ва ростгўйлик инсоннинг энг гўзал безагидир.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Imtihon va nazorat ishlarida koʻchirmachilikka qarshi ongli madaniyat shakllantirish.',
        uz_cyr: 'Имтиҳон ва назорат ишларида кўчирмачиликка қарши онгли маданият шакллантириш.',
      },
      {
        uz_lat: 'Baholash mezonlarini oldindan ochiq eʼlon qilish.',
        uz_cyr: 'Баҳолаш мезонларини олдиндан очиқ эълон қилиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Oʻquvchi xatosini tan olganda uni qanday qoʻllab-quvvatlaysiz?',
      uz_cyr: 'Ўқувчи хатосини тан олганда уни қандай қўллаб-қувватлайсиз?',
    },
  },
  {
    id: 'val-3',
    slug: 'adolat',
    title: { uz_lat: 'Adolat', uz_cyr: 'Адолат' },
    subtitle: {
      uz_lat: 'Har bir oʻquvchiga teng munosabat',
      uz_cyr: 'Ҳар бир ўқувчига тенг муносабат',
    },
    icon: 'scale-outline',
    color: '#B45309',
    definition: {
      uz_lat: 'Adolat — sinfdagi har bir oʻquvchining ijtimoiy kelib chiqishi yoki qobiliyatidan qatʼi nazar teng hurmat va xolis baho olishidir.',
      uz_cyr: 'Адолат — синфдаги ҳар бир ўқувчининг ижтимоий келиб чиқиши ёки қобилиятидан қатъи назар тенг ҳурмат ва холис баҳо олишидир.',
    },
    historicalRoot: {
      uz_lat: 'Mahmudxoʻja Behbudiy va Munavvarqori maktablarda boy va kambagʻal bolalarining bir partada oʻtirib teng bilim olishini taʼminlagan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий ва Мунавварқори мактабларда бой ва камбағал болаларининг бир партада ўтириб тенг билим олишини таъминлаган.',
    },
    mentorQuote: {
      author: { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      text: {
        uz_lat: 'Adolat bor joyda baraka va taraqqiyot boʻlur.',
        uz_cyr: 'Адолат бор жойда барака ва тараққиёт бўлур.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Savol-javoblarda faqat faol oʻquvchilarga emas, barcha oʻquvchilarga navbat berish.',
        uz_cyr: 'Савол-жавобларда фақат фаол ўқувчиларга эмас, барча ўқувчиларга навбат бериш.',
      },
      {
        uz_lat: 'Sinf qoidalarini barcha uchun bir xil qoʻllash.',
        uz_cyr: 'Синф қоидаларини барча учун бир хил қўллаш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Sinfingizda eʼtibordan chetda qolayotgan oʻquvchilar bormi?',
      uz_cyr: 'Синфингизда эътибордан четда қолаётган ўқувчилар борми?',
    },
  },
  {
    id: 'val-4',
    slug: 'insonparvarlik',
    title: { uz_lat: 'Insonparvarlik', uz_cyr: 'Инсонпарварлик' },
    subtitle: {
      uz_lat: 'Shaxs qadr-qimmatiga hurmat',
      uz_cyr: 'Шахс қадр-қимматига ҳурмат',
    },
    icon: 'heart-outline',
    color: '#BE123C',
    definition: {
      uz_lat: 'Insonparvarlik — oʻquvchining his-tuygʻularini tushunish (empatiya), jismoniy va ruhiy tazyiqdan xoli muhit yaratishdir.',
      uz_cyr: 'Инсонпарварлик — ўқувчининг ҳис-туйғуларини тушуниш (эмпатия), жисмоний ва руҳий тазйиқдан холи муҳит яратишдир.',
    },
    historicalRoot: {
      uz_lat: 'Eski maktablardagi jismoniy jazolash usulidan voz kechib, jadidlar mehr va tushuntirishga asoslangan pedagogikani joriy qilganlar.',
      uz_cyr: 'Эски мактаблардаги жисмоний жазолаш усулидан воз кечиб, жадидлар меҳр ва тушунтиришга асосланган педагогикани жорий қилганлар.',
    },
    mentorQuote: {
      author: { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
      text: {
        uz_lat: 'Bolaning qalbini sindirish — kelajak bogʻining niholini payhon qilishdir.',
        uz_cyr: 'Боланинг қалбини синдириш — келажак боғининг ниҳолини пайҳон қилишдир.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Xato qilgan oʻquvchini kamsitmasdan, «qayta urinib koʻrish» madaniyatini yoʻlga qoʻyish.',
        uz_cyr: 'Хато қилган ўқувчини камситмасдан, «қайта уриниб кўриш» маданиятини йўлга қўйиш.',
      },
      {
        uz_lat: 'Oʻquvchilarning ruhiy holatiga eʼtibor qaratish.',
        uz_cyr: 'Ўқувчиларнинг руҳий ҳолатига эътибор қаратиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Qaysi vaziyatda sizning bir ogʻiz iliq soʻzingiz oʻquvchi hayotini oʻzgartirishi mumkin?',
      uz_cyr: 'Қайси вазиятда сизнинг бир оғиз илиқ сўзингиз ўқувчи ҳаётини ўзгартириши мумкин?',
    },
  },
  {
    id: 'val-5',
    slug: 'masuliyat',
    title: { uz_lat: 'Masʼuliyat', uz_cyr: 'Масъулият' },
    subtitle: {
      uz_lat: 'Kelajak oldidagi javobgarlik',
      uz_cyr: 'Келажак олдидаги жавобгарлик',
    },
    icon: 'ribbon-outline',
    color: '#6D28D9',
    definition: {
      uz_lat: 'Masʼuliyat — oʻqituvchining oʻz ustida tinimsiz ishlashi, oʻquvchining esa oʻz bilimi va xatti-harakati uchun javobgarlikni his qilishidir.',
      uz_cyr: 'Масъулият — ўқитувчининг ўз устида тинимсиз ишлаши, ўқувчининг эса ўз билими ва хатти-ҳаракати учун жавобгарликни ҳис қилишидир.',
    },
    historicalRoot: {
      uz_lat: 'Jadidlar millat taqdiri uchun masʼuliyatni oʻz zimmalariga olib, shaxsiy mablagʻlari hisobidan maktab va nashriyotlar ochganlar.',
      uz_cyr: 'Жадидлар миллат тақдири учун масъулиятни ўз зиммаларига олиб, шахсий маблағлари ҳисобидан мактаб ва нашриётлар очганлар.',
    },
    mentorQuote: {
      author: { uz_lat: 'Munavvarqori Abdurashidxonov', uz_cyr: 'Мунавварқори Абдурашидхонов' },
      text: {
        uz_lat: 'Har bir muallim oʻz darsiga millatning taqdiri kabi masʼuliyat bilan yondashmogʻi darkor.',
        uz_cyr: 'Ҳар бир муаллим ўз дарсига миллатнинг тақдири каби масъулият билан ёндашмоғи даркор.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Oʻquvchilarga sinfda navbatchilik va loyiha sardorligi vazifalarini topshirish.',
        uz_cyr: 'Ўқувчиларга синфда навбатчилик ва лойиҳа сардорлиги вазифаларини топшириш.',
      },
      {
        uz_lat: 'Vaqtni boshqarish va rejalashtirish koʻnikmalarini oʻrgatish.',
        uz_cyr: 'Вақтни бошқариш ва режалаштириш кўникмаларини ўргатиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Oʻquvchilarda mustaqil qaror qabul qilish masʼuliyatini qanday oshirish mumkin?',
      uz_cyr: 'Ўқувчиларда мустақил қарор қабул қилиш масъулиятини қандай ошириш мумкин?',
    },
  },
  {
    id: 'val-6',
    slug: 'marifatparvarlik',
    title: { uz_lat: 'Maʼrifatparvarlik', uz_cyr: 'Маърифатпарварлик' },
    subtitle: {
      uz_lat: 'Ilm-fan va tafakkur ziyosi',
      uz_cyr: 'Илм-фан ва тафаккур зиёси',
    },
    icon: 'bulb-outline',
    color: '#0369A1',
    definition: {
      uz_lat: 'Maʼrifatparvarlik — jaholatga qarshi ilm bilan kurashish, uzluksiz oʻrganish va zamonaviy texnologiyalarni ezgulikka yoʻnaltirishdir.',
      uz_cyr: 'Маърифатпарварлик — жаҳолатга қарши илм билан курашиш, узлуксиз ўрганиш ва замонавий технологияларни эзгуликка йўналтиришдир.',
    },
    historicalRoot: {
      uz_lat: 'Isʼhoqxon Ibrat va Behbudiy gazeta, kutubxona va bosmaxonalar orqali xalqni jahon ilm-fani yutuqlaridan xabardor qilganlar.',
      uz_cyr: 'Исҳоқхон Ибрат ва Беҳбудий газета, кутубхона ва босмахоналар орқали халқни жаҳон илм-фани ютуқларидан хабардор қилганлар.',
    },
    mentorQuote: {
      author: { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      text: {
        uz_lat: 'Ilmsiz millat qorongʻu kechada yoʻlsiz qolgan karvonga oʻxshar.',
        uz_cyr: 'Илмсиз миллат қоронғу кечада йўлсиз қолган карвонга ўхшар.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Har hafta sinfda «Bir kitob — bir fikr» mutolaa soatini oʻtkazish.',
        uz_cyr: 'Ҳар ҳафта синфда «Бир китоб — бир фикр» мутолаа соатини ўтказиш.',
      },
      {
        uz_lat: 'Raqamli savodxonlik va sunʼiy intellektdan toʻgʻri foydalanishni oʻrgatish.',
        uz_cyr: 'Рақамли саводхонлик ва сунъий интеллектдан тўғри фойдаланишни ўргатиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Soʻnggi bir oyda kasbiy mahoratingizni oshirish uchun qanday yangi bilim egalladingiz?',
      uz_cyr: 'Сўнгги бир ойда касбий маҳоратингизни ошириш учун қандай янги билим эгалландингиз?',
    },
  },
  {
    id: 'val-7',
    slug: 'pedagogik_odob',
    title: { uz_lat: 'Pedagogik odob', uz_cyr: 'Педагогик одоб' },
    subtitle: {
      uz_lat: 'Muallimning maʼnaviy qiyofasi',
      uz_cyr: 'Муаллимнинг маънавий қиёфаси',
    },
    icon: 'school-outline',
    color: '#9A6B22',
    definition: {
      uz_lat: 'Pedagogik odob — oʻqituvchining nutq madaniyati, vazminligi, kiyinish odobi, shogirdlar va hamkasblar bilan samimiy muloqot meʼyoridir.',
      uz_cyr: 'Педагогик одоб — ўқитувчининг нутқ маданияти, вазминлиги, кийиниш одоби, шогирдлар ва ҳамкасблар билан самимий мулоқот меъёридир.',
    },
    historicalRoot: {
      uz_lat: '«Turkiy guliston yoxud axloq» asarida muallimning odobi, muomalasi va shaxsiy namunasi tarbiyaning bosh omili sifatida koʻrsatilgan.',
      uz_cyr: '«Туркий гулистон ёхуд ахлоқ» асарида муаллимнинг одоби, муомаласи ва шахсий намунаси тарбиянинг бош омили сифатида кўрсатилган.',
    },
    mentorQuote: {
      author: { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      text: {
        uz_lat: 'Muallimning birgina goʻzal xulqi yuzta nasihatdan taʼsirliroqdir.',
        uz_cyr: 'Муаллимнинг биргина гўзал хулқи юзта насиҳатдан таъсирлироқдир.',
      },
    },
    classroomPractices: [
      {
        uz_lat: 'Oʻquvchilarga «Siz» deb murojaat qilish va fikrini oxirigacha tinglash.',
        uz_cyr: 'Ўқувчиларга «Сиз» деб мурожаат қилиш ва фикрини охиригача тинглаш.',
      },
      {
        uz_lat: 'Stressli vaziyatlarda ham ohang va tana tilini nazorat qilish.',
        uz_cyr: 'Стрессли вазиятларда ҳам оҳанг ва тана тилини назорат қилиш.',
      },
    ],
    reflectionQuestion: {
      uz_lat: 'Oʻquvchilar sizni 10 yildan keyin qaysi fazilatingiz bilan eslashlarini xohlaysiz?',
      uz_cyr: 'Ўқувчилар сизни 10 йилдан кейин қайси фазилатингиз билан эслашларини хоҳлайсиз?',
    },
  },
];

export const MOCK_KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  {
    id: 'k-1',
    title: {
      uz_lat: 'Turkiy guliston yoxud axloq',
      uz_cyr: 'Туркий гулистон ёхуд ахлоқ',
    },
    author: { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
    year: '1913',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 12,
    externalUrl: 'https://mutolaa.com/uz/book/turkiy-guliston-yoxud-axloq',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Oʻzbek pedagogikasining shoh asari. Yaxshi va yomon xulqlar, tarbiyaning hayotiy ahamiyati haqida.',
      uz_cyr: 'Ўзбек педагогикасининг шоҳ асари. Яхши ва ёмон хулқлар, тарбиянинг ҳаётий аҳамияти ҳақида.',
    },
    content: {
      uz_lat: 'Asarda inson kamoloti uchun zarur boʻlgan fazilatlar — fatonat, diyonat, shijoat, iffat, qanoat, sabr, intizom, vijdon va vatan sevgisi chuqur tahlil qilinadi.\n\nAvloniy tarbiyani uch qismga boʻladi:\n1. Badan tarbiyasi — sogʻlom tana va pokizalik.\n2. Fikr tarbiyasi — aql va mantiqiy tafakkurni oʻstirish.\n3. Axloq tarbiyasi — insoniy fazilatlarni shakllantirish.\n\nZamonaviy oʻqituvchi ushbu asardan har bir darsning tarbiyaviy maqsadini belgilashda tayanch manba sifatida foydalanishi mumkin.',
      uz_cyr: 'Асарда инсон камолоти учун зарур бўлган фазилатлар — фатонат, диёнат, шижоат, иффат, қаноат, сабр, интизом, виждон ва ватан севгиси чуқур таҳлил қилинади.\n\nАвлоний тарбияни уч қисмга бўлади:\n1. Бадан тарбияси — соғлом тана ва покизалик.\n2. Фикр тарбияси — ақл ва мантиқий тафаккурни ўстириш.\n3. Ахлоқ тарбияси — инсоний фазилатларни шакллантириш.\n\nЗамонавий ўқитувчи ушбу асардан ҳар бир дарснинг тарбиявий мақсадини белгилашда таянч манба сифатида фойдаланиши мумкин.',
    },
    tags: [
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
      { uz_lat: 'Tarbiya', uz_cyr: 'Тарбия' },
    ],
  },
  {
    id: 'k-2',
    title: {
      uz_lat: 'Oila yoki oila boshqarish tartiblari',
      uz_cyr: 'Оила ёки оила бошқариш тартиблари',
    },
    author: { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
    year: '1914',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 10,
    summary: {
      uz_lat: 'Bola tarbiyasida ota-ona masʼuliyati, sogʻlom muhit va aqliy rivojlanish asoslari.',
      uz_cyr: 'Бола тарбиясида ота-она масъулияти, соғлом муҳит ва ақлий ривожланиш асослари.',
    },
    content: {
      uz_lat: 'Fitrat ushbu asarida jamiyatning mustahkamligi oiladan boshlanishini ilmiy asoslab beradi. Farzand tarbiyasi faqat maktabning emas, balki birinchi navbatda oilaning vazifasidir.\n\nMuallif bolani mustaqil fikrlashga, mehnatsevarlikka va oʻz qadrini bilishga oʻrgatish zarurligini taʼkidlaydi. Ota-ona va oʻqituvchi oʻrtasidagi hamkorlik bolaning kelajakdagi muvaffaqiyatini belgilaydi.',
      uz_cyr: 'Фитрат ушбу асарида жамиятнинг мустаҳкамлиги оиладан бошланишини илмий асослаб беради. Фарзанд тарбияси фақат мактабнинг эмас, балки биринчи навбатда оиланинг вазифасидир.\n\nМуаллиф болани мустақил фикрлашга, меҳнатсеварликка ва ўз қадрини билишга ўргатиш зарурлигини таъкидлайди. Ота-она ва ўқитувчи ўртасидаги ҳамкорлик боланинг келажакдаги муваффақиятини белгилайди.',
    },
    tags: [
      { uz_lat: 'Oila', uz_cyr: 'Оила' },
      { uz_lat: 'Psixologiya', uz_cyr: 'Психология' },
    ],
  },
  {
    id: 'k-3',
    title: {
      uz_lat: 'Ikki emas, toʻrt til lozim',
      uz_cyr: 'Икки эмас, тўрт тил лозим',
    },
    author: { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
    year: '1913',
    type: 'article',
    category: 'metodika',
    readTimeMinutes: 6,
    summary: {
      uz_lat: '«Oyina» jurnalida chop etilgan mashhur maqola: koʻp tillilik va zamonaviy fanlarni egallash zaruriyati.',
      uz_cyr: '«Ойина» журналида чоп этилган машҳур мақола: кўп тиллилик ва замонавий фанларни эгаллаш зарурияти.',
    },
    content: {
      uz_lat: 'Behbudiy oʻz maqolasida yoshlarning dunyoqarashini kengaytirish va jahon ilm-fanidan bahramand boʻlishi uchun ona tili bilan bir qatorda mintaqaviy va xorijiy tillarni oʻrganishi shart ekanini uqtiradi.\n\nBugungi raqamli davrda ham bu gʻoya oʻz dolzarbligini yoʻqotmagan: til bilish — zamonaviy texnologiyalar va xalqaro ilmiy manbalarga eshik ochadi.',
      uz_cyr: 'Беҳбудий ўз мақоласида ёшларнинг дунёқарашини кенгайтириш ва жаҳон илм-фанидан баҳраманд бўлиши учун она тили билан бир қаторда минтақавий ва хорижий тилларни ўрганиши шарт эканини уқтиради.\n\nБугунги рақамли даврда ҳам бу ғоя ўз долзарблигини йўқотмаган: тил билиш — замонавий технологиялар ва халқаро илмий манбаларга эшик очади.',
    },
    tags: [
      { uz_lat: 'Tillar', uz_cyr: 'Тиллар' },
      { uz_lat: 'Maʼrifat', uz_cyr: 'Маърифат' },
    ],
  },
  {
    id: 'k-4',
    title: {
      uz_lat: 'Usuli savtiya va boshlangʻich taʼlim',
      uz_cyr: 'Усули савтия ва бошланғич таълим',
    },
    author: { uz_lat: 'Munavvarqori Abdurashidxonov', uz_cyr: 'Мунавварқори Абдурашидхонов' },
    year: '1907',
    type: 'article',
    category: 'metodika',
    readTimeMinutes: 8,
    summary: {
      uz_lat: 'Tovush metodi orqali savod oʻrgatish tajribasi va darslik tuzish tamoyillari.',
      uz_cyr: 'Товуш методи орқали савод ўргатиш тажрибаси ва дарслик тузиш тамойиллари.',
    },
    content: {
      uz_lat: 'Munavvarqori Toshkentda ochgan yangi usul maktablarida bolalarni 3–4 yil oʻrniga bir necha oy ichida oʻqish va yozishga oʻrgatishga erishgan. Buning siri — tovushlarni tushunish va hayotiy misollar bilan bogʻlash edi.\n\n«Adibi avval» va «Adibi soniy» kitoblari boshlangʻich sinf oʻqituvchilari uchun tizimli metodik qoʻllanma vazifasini bajargan.',
      uz_cyr: 'Мунавварқори Тошкентда очган янги усул мактабларида болаларни 3–4 йил ўрнига бир неча ой ичида ўқиш ва ёзишга ўргатишга эришган. Бунинг сири — товушларни тушуниш ва ҳаётий мисоллар билан боғлаш эди.\n\n«Адиби аввал» ва «Адиби соний» китоблари бошланғич синф ўқитувчилари учун тизимли методик қўлланма вазифасини бажарган.',
    },
    tags: [
      { uz_lat: 'Metodika', uz_cyr: 'Методика' },
      { uz_lat: 'Savod', uz_cyr: 'Савод' },
    ],
  },
  {
    id: 'k-5',
    title: {
      uz_lat: 'Mezon uz-zamon (Zamon mezoni)',
      uz_cyr: 'Мезон уз-замон (Замон мезони)',
    },
    author: { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
    year: '1918',
    type: 'book',
    category: 'tarix',
    readTimeMinutes: 9,
    summary: {
      uz_lat: 'Tarixiy tafakkur, taraqqiyot va zamon bilan hamnafas yashash falsafasi.',
      uz_cyr: 'Тарихий тафаккур, тараққиёт ва замон билан ҳамнафас яшаш фалсафаси.',
    },
    content: {
      uz_lat: 'Isʼhoqxon Ibrat asarida jamiyatning oʻzgaruvchan davrlarga moslashuvi, ilm-fan va texnika yangiliklarini qabul qilish zarurati haqida soʻz yuritadi.\n\nAlloma oʻtmishdan ibrat olish, biroq eskilikka yopishib olmasdan kelajak sari dadil intilish lozimligini uqtiradi.',
      uz_cyr: 'Исҳоқхон Ибрат асарида жамиятнинг ўзгарувчан даврларга мослашуви, илм-фан ва техника янгиликларини қабул қилиш зарурати ҳақида сўз юритади.\n\nАллома ўтмишдан ибрат олиш, бироқ эскиликка ёпишиб олмасдан келажак сари дадил интилиш лозимлигини уқтиради.',
    },
    tags: [
      { uz_lat: 'Tarix', uz_cyr: 'Тарих' },
      { uz_lat: 'Falsafa', uz_cyr: 'Фалсафа' },
    ],
  },
  {
    id: 'k-h1',
    title: {
      uz_lat: 'Goʻzal xulq va ilm fazilati haqida hadislar',
      uz_cyr: 'Гўзал хулқ ва илм фазилати ҳақида ҳадислар',
    },
    author: {
      uz_lat: 'Imom Buxoriy va Imom Termiziy toʻplamlaridan',
      uz_cyr: 'Имом Бухорий ва Имом Термизий тўпламларидан',
    },
    year: 'Hadis',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 5,
    summary: {
      uz_lat: 'Inson kamoloti, goʻzal xulq, muallimlik masʼuliyati va ilm olish fazilati haqidagi sahih hadislar.',
      uz_cyr: 'Инсон камолоти, гўзал хулқ, муаллимлик масъулияти ва илм олиш фазилати ҳақидаги саҳиҳ ҳадислар.',
    },
    content: {
      uz_lat: '1. «Sizlarning eng yaxshingiz — xulqi eng goʻzal boʻlganingizdir.» (Imom Buxoriy rivoyati)\n\nPedagogik talqin: Abdulla Avloniy taʼkidlaganidek, bilim bilan birga goʻzal xulq tarbiyasini berish ustozning bosh vazifasidir.\n\n2. «Osonlashtiring, qiyinlashtirmang; xushxabar bering, bezdirmang.» (Imom Buxoriy va Muslim)\n\nPedagogik talqin: Zamonaviy darsda oʻquvchini qoʻrqitish emas, qiziqtirish va ragʻbatlantirish orqali ilmga muhabbat uygʻotish lozim.\n\n3. «Beshikdan qabrgacha ilm izlang.»\n\nPedagogik talqin: Uzluksiz oʻrganish (lifelong learning) — ham ustoz, ham shogird uchun taraqqiyot kalitidir.',
      uz_cyr: '1. «Сизларнинг энг яхшингиз — хулқи энг гўзал бўлганингиздир.» (Имом Бухорий ривояти)\n\nПедагогик талқин: Абдулла Авлоний таъкидлаганидек, билим билан бирга гўзал хулқ тарбиясини бериш устознинг бош вазифасидир.\n\n2. «Осонлаштиринг, қийинлаштирманг; хушхабар беринг, бездирманг.» (Имом Бухорий ва Муслим)\n\nПедагогик талқин: Замонавий дарсда ўқувчини қўрқитиш эмас, қизиқтириш ва рағбатлантириш орқали илмга муҳаббат уйғотиш лозим.\n\n3. «Бешикдан қабргача илм изланг.»\n\nПедагогик талқин: Узлуксиз ўрганиш (lifelong learning) — ҳам устоз, ҳам шогирд учун тараққиёт калитидир.',
    },
    tags: [
      { uz_lat: 'Hadis', uz_cyr: 'Ҳадис' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-h2',
    title: {
      uz_lat: 'Rostgoʻylik, omonat va hurmat haqida hadislar',
      uz_cyr: 'Ростгўйлик, омонат ва ҳурмат ҳақида ҳадислар',
    },
    author: {
      uz_lat: 'Imom Buxoriy va Abu Dovud rivoyatlaridan',
      uz_cyr: 'Имом Бухорий ва Абу Довуд ривоятларидан',
    },
    year: 'Hadis',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 5,
    summary: {
      uz_lat: 'Halollik, kattalarga hurmat, kichiklarga mehr va oʻzaro muomala odobi haqidagi hikmatli hadislar.',
      uz_cyr: 'Ҳалоллик, катталарга ҳурмат, кичикларга меҳр ва ўзаро муомала одоби ҳақидаги ҳикматли ҳадислар.',
    },
    content: {
      uz_lat: '1. «Rostgoʻylik ezgulikka yetaklaydi, ezgulik esa jannatga olib boradi.» (Imom Buxoriy)\n\nDarsda qoʻllash: Baholashda va uy vazifalarida akademik halollik madaniyatini shakllantirish.\n\n2. «Kichiklarimizga rahm qilmagan va kattalarimizning qadrini bilmagan kishi bizdan emas.» (Imom Termiziy)\n\nDarsda qoʻllash: Sinfda katta-kichikka hurmat, oʻzaro empatiya va hamjihatlik muhitini yaratish.\n\n3. «Ota-ona farzandiga goʻzal odobdan koʻra yaxshiroq meros qoldira olmaydi.» (Imom Termiziy)\n\nDarsda qoʻllash: Fitratning «Oila» asaridagi ota-ona va maktab hamkorligi gʻoyasi bilan bevosita uygʻundir.',
      uz_cyr: '1. «Ростгўйлик эзгуликка етаклайди, эзгулик эса жаннатга олиб боради.» (Имом Бухорий)\n\nДарсда қўллаш: Баҳолашда ва уй вазифаларида академик ҳалоллик маданиятини шакллантириш.\n\n2. «Кичикларимизга раҳм қилмаган ва катталаримизнинг қадрини билмаган киши биздан эмас.» (Имом Термизий)\n\nДарсда қўллаш: Синфда катта-кичикка ҳурмат, ўзаро эмпатия ва ҳамжиҳатлик муҳитини яратиш.\n\n3. «Ота-она фарзандига гўзал одобдан кўра яхшироқ мерос қолдира олмайди.» (Имом Термизий)\n\nДарсда қўллаш: Фитратнинг «Оила» асаридаги ота-она ва мактаб ҳамкорлиги ғояси билан бевосита уйғундир.',
    },
    tags: [
      { uz_lat: 'Hadis', uz_cyr: 'Ҳадис' },
      { uz_lat: 'Odob', uz_cyr: 'Одоб' },
    ],
  },
  {
    id: 'k-h3',
    title: {
      uz_lat: 'Sabr, mehr va jamoaviy hamjihatlik hadislari',
      uz_cyr: 'Сабр, меҳр ва жамоавий ҳамжиҳатлик ҳадислари',
    },
    author: {
      uz_lat: 'Sahih hadislar toʻplamidan',
      uz_cyr: 'Саҳиҳ ҳадислар тўпламидан',
    },
    year: 'Hadis',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 4,
    summary: {
      uz_lat: 'Gʻazabni jilovlash, kechirimlilik va jamiyatga foydali inson boʻlish haqidagi hadislar.',
      uz_cyr: 'Ғазабни жиловлаш, кечиримлилик ва жамиятга фойдали инсон бўлиш ҳақидаги ҳадислар.',
    },
    content: {
      uz_lat: '1. «Kuchli kishi kurashda yenggan emas, balki gʻazablangan vaqtda oʻzini tuta olgan kishidir.» (Imom Buxoriy)\n\nPedagogik xulosa: Sinfdagi konfliktli vaziyatlarda muallimning vazminligi muammoni yarim yoʻlda hal qiladi.\n\n2. «Insonlarning eng yaxshisi — insonlarga koʻproq foydasi tegadiganidir.»\n\nPedagogik xulosa: Oʻquvchilarda ijtimoiy masʼuliyat va jamoaga xizmat qilish tuygʻusini tarbiyalash.',
      uz_cyr: '1. «Кучли киши курашда енгган эмас, балки ғазабланган вақтда ўзини тута олган кишидир.» (Имом Бухорий)\n\nПедагогик хулоса: Синфдаги конфликтли вазиятларда муаллимнинг вазминлиги муаммони ярим йўлда ҳал қилади.\n\n2. «Инсонларнинг энг яхшиси — инсонларга кўпроқ фойдаси тегадиганидир.»\n\nПедагогик хулоса: Ўқувчиларда ижтимоий масъулият ва жамоага хизмат қилиш туйғусини тарбиялаш.',
    },
    tags: [
      { uz_lat: 'Sabr', uz_cyr: 'Сабр' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-s1',
    title: {
      uz_lat: 'Ikki doʻst va halol mehnat (Jadid hikoyasi)',
      uz_cyr: 'Икки дўст ва ҳалол меҳнат (Жадид ҳикояси)',
    },
    author: { uz_lat: 'Abdulla Avloniy merosidan', uz_cyr: 'Абдулла Авлоний меросидан' },
    year: '1913',
    type: 'hikoya',
    category: 'adabiyot',
    readTimeMinutes: 5,
    summary: {
      uz_lat: 'Chin doʻstlik, sinovli damlarda sadoqat va halol mehnatning qadri haqidagi ibratli jadid hikoyasi.',
      uz_cyr: 'Чин дўстлик, синовли дамларда садоқат ва ҳалол меҳнатнинг қадри ҳақидаги ибратли жадид ҳикояси.',
    },
    content: {
      uz_lat: 'Qadimda ikki yaqin doʻst boʻlgan ekan. Biri ilm va hunar oʻrganib, halol mehnati bilan elga naf keltirar, ikkinchisi esa yengil yoʻl bilan boyishni orzu qilar ekan. Kunlardan bir kun ular safarga chiqishibdi. Yoʻlda ogʻir sinov kelganda, yengil hayotga oʻrgangan doʻst chorasiz qolibdi. Shunda ilmli va hunarli doʻst oʻz bilimi va mehnati bilan ikkalasini ham qutqaribdi.\n\nIbrat: Avloniy yozganidek, «Ilm va hunar — hech qachon tugamaydigan xazinadir; mol-dunyo ketadi, ammo aql va odob inson bilan qoladi».',
      uz_cyr: 'Қадимда икки яқин дўст бўлган экан. Бири илм ва ҳунар ўрганиб, ҳалол меҳнати билан элга наф келтирар, иккинчиси эса енгил йўл билан бойишни орзу қилар экан. Кунлардан бир кун улар сафарга чиқишибди. Йўлда оғир синов келганда, енгил ҳаётга ўрганган дўст чорасиз қолибди. Шунда илмли ва ҳунарли дўст ўз билими ва меҳнати билан иккаласини ҳам қутқарибди.\n\nИбрат: Авлоний ёзганидек, «Илм ва ҳунар — хеч қачон тугамайдиган хазинадир; мол-дунё кетади, аммо ақл ва одоб инсон билан қолади».',
    },
    tags: [
      { uz_lat: 'Hikoya', uz_cyr: 'Ҳикоя' },
      { uz_lat: 'Doʻstlik', uz_cyr: 'Дўстлик' },
    ],
  },
  {
    id: 'k-s2',
    title: {
      uz_lat: 'Vaqtni qadrlagan shogird (Jadid hikoyasi)',
      uz_cyr: 'Вақтни қадрлаган шогирд (Жадид ҳикояси)',
    },
    author: { uz_lat: 'Sadriddin Ayniy («Tahzib us-sibyon»)', uz_cyr: 'Садриддин Айний («Таҳзиб ус-сибён»)' },
    year: '1909',
    type: 'hikoya',
    category: 'adabiyot',
    readTimeMinutes: 4,
    summary: {
      uz_lat: 'Vaqtni behuda sarflamaslik, har bir kundan foydali ilm olish haqida maktab oʻquvchilari uchun hikoya.',
      uz_cyr: 'Вақтни беҳуда сарфламаслик, ҳар бир кундан фойдали илм олиш ҳақида мактаб ўқувчилари учун ҳикоя.',
    },
    content: {
      uz_lat: 'Ustoz bir kuni shogirdlariga ikkita koʻza koʻrsatibdi: birining tubi butun, ikkinchisi esa teshik ekan. «Agar teshik koʻzaga suv quysangiz, nima boʻladi?» — deb soʻrabdi. Shogirdlar: «Suv oqib ketadi, koʻza toʻlmaydi», — deyishibdi.\n\nUstoz shunda tabassum bilan debdi: «Vaqtni behuda oʻyin va dangasalik bilan oʻtkazadigan kishining umri ham shu teshik koʻzaga oʻxshaydi. Har kun bir sahifa oʻqigan bola esa yil oxirida katta xazina toʻplaydi».',
      uz_cyr: 'Устоз бир куни шогирдларига иккита кўза кўрсатибди: бирининг туби бутун, иккинчиси эса тешик экан. «Агар тешик кўзага сув қуйсангиз, нима бўлади?» — деб сўрабди. Шогирдлар: «Сув оқиб кетади, кўза тўлмайди», — дейишибди.\n\nУстоз шунда табассум билан дебди: «Вақтни беҳуда ўйин ва дангасалик билан ўтказадиган кишининг умри ҳам шу тешик кўзага ўхшайди. Ҳар кун бир саҳифа ўқиган бола эса йил охирида катта хазина тўплайди».',
    },
    tags: [
      { uz_lat: 'Hikoya', uz_cyr: 'Ҳикоя' },
      { uz_lat: 'Vaqt', uz_cyr: 'Вақт' },
    ],
  },
  {
    id: 'k-s3',
    title: {
      uz_lat: 'Ilmsiz boylikning oqibati (Jadid hikoyasi)',
      uz_cyr: 'Илмсиз бойликнинг оқибати (Жадид ҳикояси)',
    },
    author: { uz_lat: 'Mahmudxoʻja Behbudiy gʻoyalari asosida', uz_cyr: 'Маҳмудхўжа Беҳбудий ғоялари асосида' },
    year: '1911',
    type: 'hikoya',
    category: 'adabiyot',
    readTimeMinutes: 5,
    summary: {
      uz_lat: 'Farzandga faqat mol-mulk emas, balki zamonaviy ilm va kasb-hunar oʻrgatish zarurligi haqida hikoya.',
      uz_cyr: 'Фарзандга фақат мол-мулк эмас, балки замонавий илм ва касб-ҳунар ўргатиш зарурлиги ҳақида ҳикоя.',
    },
    content: {
      uz_lat: 'Bir badavlat savdogar oʻgʻlini maktabga bermay, «Mening davlatim yetadi, oʻqib nima qiladi?» deb oʻylardi. Oʻgʻil esa yomon davralarga qoʻshilib, hisob-kitobni va kasbni bilmagani uchun bor boylikni tezda yoʻqotdi. Shunda u otasining doʻstidan najot soʻradi. Doʻsti esa unga pul emas, hunar va oʻqish-yozish oʻrgatdi.\n\nXulosa: Behbudiy taʼkidlaganidek, «Ilmsiz va tarbiyasiz qoldirilgan farzand — ota-onaning eng katta pushaymonidir».',
      uz_cyr: 'Бир бадавлат савдогар ўғлини мактабга бермай, «Менинг давлатим етади, ўқиб нима қилади?» деб ўйларди. Ўғил эса ёмон давраларга қўшилиб, ҳисоб-китобни ва касбни билмагани учун бор бойликни тезда йўқотди. Шунда у отасининг дўстидан нажот сўради. Дўсти эса унга пул эмас, ҳунар ва ўқиш-ёзиш ўргатди.\n\nХулоса: Беҳбудий таъкидлаганидек, «Илмсиз ва тарбиясиз қолдирилган фарзанд — ота-онанинг энг катта пушаймонилир».',
    },
    tags: [
      { uz_lat: 'Hikoya', uz_cyr: 'Ҳикоя' },
      { uz_lat: 'Ilm', uz_cyr: 'Илм' },
    ],
  },
  {
    id: 'k-s4',
    title: {
      uz_lat: 'Ona tili va kitobga mehr (Jadid hikoyasi)',
      uz_cyr: 'Она тили ва китобга меҳр (Жадид ҳикояси)',
    },
    author: { uz_lat: 'Munavvarqori («Adibi soniy» ruhida)', uz_cyr: 'Мунавварқори («Адиби соний» руҳида)' },
    year: '1907',
    type: 'hikoya',
    category: 'adabiyot',
    readTimeMinutes: 4,
    summary: {
      uz_lat: 'Ona tilini asrash, kitobni eʼzozlash va savodxonlikning inson hayotidagi oʻrni haqida hikoya.',
      uz_cyr: 'Она тилини асраш, китобни эъзозлаш ва саводхонликнинг инсон ҳаётидаги ўрни ҳақида ҳикоя.',
    },
    content: {
      uz_lat: 'Kichkina Kamol yangi usul maktabiga borgan birinchi haftasidayoq boʻgʻinlarni qoʻshib oʻqishni oʻrgandi. Uyga kelib, bobosiga gazeta oʻqib berganda, bobosining koʻzlariga sevinch yoshi keldi: «Bolam, sen bugun nafaqat oʻzing, balki butun xonadonimizning koʻzini ochding», — dedi.\n\nSabogʻi: Savod va kitobxonlik bir insonni emas, butun jamiyatni yorugʻlikka olib chiqadi.',
      uz_cyr: 'Кичкина Камол янги усул мактабига борган биринчи ҳафтасидаёқ бўғинларни қўшиб ўқишни ўрганди. Уйга келиб, бобосига газета ўқиб берганда, бобосининг кўзларига севинч ёши келди: «Болам, сен бугун нафақат ўзинг, балки бутун хонадонимизнинг кўзини очдинг», — деди.\n\nСабоғи: Савод ва китобхонлик бир инсонни эмас, бутун жамиятни ёруғликка олиб чиқади.',
    },
    tags: [
      { uz_lat: 'Kitobxonlik', uz_cyr: 'Китобхонлик' },
      { uz_lat: 'Ona tili', uz_cyr: 'Она тили' },
    ],
  },
  {
    id: 'k-sm1',
    title: {
      uz_lat: 'Shamoili Muhammadiyya: Nutq odobi va muomala',
      uz_cyr: 'Шамоили Муҳаммадия: Нутқ одоби ва муомала',
    },
    author: {
      uz_lat: 'Imom at-Termiziy (Tarj. Sayyid Maxmud Taroziy)',
      uz_cyr: 'Имом ат-Термизий (Тарж. Саййид Махмуд Тарозий)',
    },
    year: 'Shamoili Muhammadiyya',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 6,
    summary: {
      uz_lat: '«Shamoili Muhammadiyya» asaridan nutq madaniyati, tushuntirish mahorati va sabr haqidagi hadislar (168, 169, 269).',
      uz_cyr: '«Шамоили Муҳаммадия» асаридан нутқ маданияти, тушунтириш маҳорати ва сабр ҳақидаги ҳадислар (168, 169, 269).',
    },
    content: {
      uz_lat: '1. Nutq ravonligi (168-hadis, Oisha r.a.): «Rasululloh sollallohu alayhi vasallamning soʻzlari paydar-pay va shoshqaloq boʻlmas edi. Balki sof-sof, har jumlalari bir-biridan alohida va ravshan boʻlardi. Majlislarida oʻtirgan odam soʻzlarini tushunib, yod ham qilib olar edi.»\n\n2. Tushuntirishda takror (169-hadis, Anas r.a.): «Mazmuni mushkul boʻlgan soʻzni xalq yaxshi tushunsin deb, uch marta qaytarib aytardilar.»\n\n3. Sabr va muloyimlik (269-hadis, Anas r.a.): «Men Rasululloh sollallohu alayhi vasallamga oʻn yil xizmat qildim. Bu uzun muddatda menga biror marta “uf” demadilar; qilgan ishimga “nima uchun bunday qilding?” yoki qilmagan ishimga “nima uchun buni qilmading?” deb ranjitmadilar.»\n\nPedagogik xulosa: Darsda aniq, dona-dona gapirish, murakkab mavzuni sabr bilan tushuntirish va oʻquvchiga muloyim muomala qilish — ustozlik odobining eng oliy namunasi.',
      uz_cyr: '1. Нутқ равонлиги (168-ҳадис, Оиша р.а.): «Расулуллоҳ соллаллоҳу алайҳи васалламнинг сўзлари пайдар-пай ва шошқалоқ бўлмас эди. Балки соф-соф, ҳар жумлалари бир-биридан алоҳида ва равшан бўларди. Мажлисларида ўтирган одам сўзларини тушуниб, ёд ҳам қилиб олар эди.»\n\n2. Тушунтиришда такрор (169-ҳадис, Анас р.а.): «Мазмуни мушкул бўлган сўзни халқ яхши тушунсин деб, уч марта қайтариб айтардилар.»\n\n3. Сабр ва мулойимлик (269-ҳадис, Анас р.а.): «Мен Расулуллоҳ соллаллоҳу алайҳи васалламга ўн йил хизмат қилдим. Бу узун муддатда менга бирор марта “уф” демадилар; қилган ишимга “нима учун бундай қилдинг?” ёки қилмаган ишимга “нима учун буни қилмадинг?” деб ранжитмадилар.»\n\nПедагогик хулоса: Дарсда аниқ, дона-дона гапириш, мураккаб мавзуни сабр билан тушунтириш ва ўқувчига мулойим муомала қилиш — устозлик одобининг энг олий намунаси.',
    },
    tags: [
      { uz_lat: 'Shamoil', uz_cyr: 'Шамоил' },
      { uz_lat: 'Nutq odobi', uz_cyr: 'Нутқ одоби' },
    ],
  },
  {
    id: 'k-sm2',
    title: {
      uz_lat: 'Shamoili Muhammadiyya: Kechirimlilik, halimlik va tavoze',
      uz_cyr: 'Шамоили Муҳаммадия: Кечиримлилик, ҳалимлик ва тавозе',
    },
    author: {
      uz_lat: 'Imom at-Termiziy (Tarj. Sayyid Maxmud Taroziy)',
      uz_cyr: 'Имом ат-Термизий (Тарж. Саййид Махмуд Тарозий)',
    },
    year: 'Shamoili Muhammadiyya',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 7,
    summary: {
      uz_lat: 'Yomonlikka yaxshilik bilan javob berish (Zayd ibn Saʼna voqeasi), birovni ayblamaslik va kamtarlik (271, 275-hadislar).',
      uz_cyr: 'Ёмонликка яхшилик билан жавоб бериш (Зайд ибн Саъна воқеаси), бировни айбламаслик ва камтарлик (271, 275-ҳадислар).',
    },
    content: {
      uz_lat: '1. Kechirimlilik va halimlik (271-hadis, Oisha r.a.): «Bir kishi Janobga yomonlik qilsa, u kishi yomonlik qilmas edilar, balki afv etar edilar.» Zayd ibn Saʼna qarz soʻrab qoʻpol muomala qilganda ham, gʻazablanmasdan tabassum bilan haqqini ortigʻi bilan ado etganlar.\n\n2. Uch yuksak xulq (275-hadis, Hasan r.a.): «Uch narsadan oʻzlarini tiyar edilar: hech kimni yuziga yomonlamas edilar, hech kimni ortidan ayblamas edilar, hech kimning aybini topish uchun tajassus (kovlashtirish) qilmas edilar.»\n\n3. Kamtarlik (257-hadis): Bir ayol hojatini aytmoqchi boʻlganda, «Madina koʻchalaridan qaysi birini xohlasang, oʻsha yerda oʻtirib arzingni eshitay», — deb tavoze koʻrsatganlar.\n\nPedagogik xulosa: Oʻqituvchi sinfdagi nizolarda shaxsiy ranjishdan ustun turishi, oʻquvchining aybini ommaga oshkor qilmasligi zarur.',
      uz_cyr: '1. Кечиримлилик ва ҳалимлик (271-ҳадис, Оиша р.а.): «Бир киши Жанобга ёмонлик қилса, у киши ёмонлик қилмас эдилар, балки афв этар эдилар.» Зайд ибн Саъна қарз сўраб қўпол муомала қилганда ҳам, ғазабланмасдан табассум билан ҳаққини ортиғи билан адо этганлар.\n\n2. Уч юксак хулқ (275-ҳадис, Ҳасан р.а.): «Уч нарсадан ўзларини тияр эдилар: ҳеч кимни юзига ёмонламас эдилар, ҳеч кимни ортидан айбламас эдилар, ҳеч кимнинг айбини топиш учун тажассус (ковлаштириш) қилмас эдилар.»\n\n3. Камтарлик (257-ҳадис): Бир аёл ҳожатини айтмоқчи бўлганда, «Мадина кўчаларидан қайси бирини хоҳласанг, ўша ерда ўтириб арзингни эшитай», — деб тавозе кўрсатганлар.\n\nПедагогик хулоса: Ўқитувчи синфдаги низоларда шахсий ранжишдан устун туриши, ўқувчининг айбини оммага ошкор қилмаслиги зарур.',
    },
    tags: [
      { uz_lat: 'Shamoil', uz_cyr: 'Шамоил' },
      { uz_lat: 'Halimlik', uz_cyr: 'Ҳалимлик' },
    ],
  },
  {
    id: 'k-sm3',
    title: {
      uz_lat: 'Shamoili Muhammadiyya: Tabassum, xatoni tuzatish va ustoz tanlash',
      uz_cyr: 'Шамоили Муҳаммадия: Табассум, хатони тузатиш ва устоз танлаш',
    },
    author: {
      uz_lat: 'Imom at-Termiziy (Tarj. Sayyid Maxmud Taroziy)',
      uz_cyr: 'Имом ат-Термизий (Тарж. Саййид Махмуд Тарозий)',
    },
    year: 'Shamoili Muhammadiyya',
    type: 'hadis',
    category: 'axloq',
    readTimeMinutes: 5,
    summary: {
      uz_lat: 'Ochiq chehra va tabassum, odamni izza qilmasdan xatosini toʻgʻrilash hamda ishonchli ustozdan ilm olish (172, 270, 326).',
      uz_cyr: 'Очиқ чеҳра ва табассум, одамни изза қилмасдан хатосини тўғрилаш ҳамда ишончли устоздан илм олиш (172, 270, 326).',
    },
    content: {
      uz_lat: '1. Tabassum bilan muloqot (172-hadis): «Rasululloh sollallohu alayhi vasallamdan ziyoda tabassum qiladigan bir zotni koʻrmadim — oʻzlari naqadar gʻamda boʻlsalar ham, sahobalarga tabassum bilan muloqot etar edilar.»\n\n2. Yuziga aytib ranjitmaslik (270-hadis): Bir kishida nomunosib holatni koʻrsalar, uning yuziga aytib izza qilmas, balki ketganidan keyin umumiy tarzda toʻgʻri yoʻlni tushuntirar edilar.\n\n3. Ustoz va ilm masʼuliyati (326-hadis, Imom ibn Sirin): «Ilmni kimlardan olayotganingizga qaranglar — ustoz va shogird suhbatining taʼsiri uzoq zamon qoladi.»\n\nPedagogik xulosa: Sinfga tabassum bilan kirish, oʻquvchini shaxsan kamsitmasdan toʻgʻrilash va muallimning shaxsiy maʼnaviy pokligi tarbiyaning asosidir.',
      uz_cyr: '1. Табассум билан мулоқот (172-ҳадис): «Расулуллоҳ соллаллоҳу алайҳи васалламдан зиёда табассум қиладиган бир зотни кўрмадим — ўзлари нақадар ғамда бўлсалар ҳам, саҳобаларга табассум билан мулоқот этар эдилар.»\n\n2. Юзига айтиб ранжитмаслик (270-ҳадис): Бир кишида номуносиб ҳолатни кўрсалар, унинг юзига айтиб изза қилмас, балки кетганидан кейин умумий тарзда тўғри йўлни тушунтирар эдилар.\n\n3. Устоз ва илм масъулияти (326-ҳадис, Имом ибн Сирин): «Илмни кимлардан олаётганингизга қаранглар — устоз ва шогирд суҳбатининг таъсири узоқ замон қолади.»\n\nПедагогик хулоса: Синфга табассум билан кириш, ўқувчини шахсан камситмасдан тўғрилаш ва муаллимнинг шахсий маънавий поклиги тарбиянинг асосидир.',
    },
    tags: [
      { uz_lat: 'Shamoil', uz_cyr: 'Шамоил' },
      { uz_lat: 'Ustoz odobi', uz_cyr: 'Устоз одоби' },
    ],
  },
  {
    id: 'k-m1',
    title: {
      uz_lat: 'Oʻtkan kunlar (Audio & E-kitob)',
      uz_cyr: 'Ўткан кунлар (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
    year: '1925',
    type: 'book',
    category: 'adabiyot',
    readTimeMinutes: 25,
    externalUrl: 'https://mutolaa.com/uz/book/o-tkan-kunlar',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Oʻzbek romanchiligining shoh asari. Yoshlar ishlari agentligining «Mutolaa» loyihasida toʻliq audio va elektron shaklda.',
      uz_cyr: 'Ўзбек романчилигининг шоҳ асари. Ёшлар ишлари агентлигининг «Мутолаа» лойиҳасида тўлиқ аудио ва электрон шаклда.',
    },
    content: {
      uz_lat: '«Oʻtkan kunlar» — XIX asr oʻrtalaridagi Turkiston ijtimoiy hayoti, Otabek va Kumush muhabbati orqali milliy uygʻonish, halollik va vatanparvarlik gʻoyalarini aks ettiruvchi buyuk roman.\n\n«Mutolaa» platformasida ushbu asarni professional aktyorlar ijrosidagi audio kitob va elektron kitob shaklida bepul tinglashingiz va oʻqishingiz mumkin.',
      uz_cyr: '«Ўткан кунлар» — XIX аср ўрталаридаги Туркистон ижтимоий ҳаёти, Отабек ва Кумуш муҳаббати орқали миллий уйғониш, ҳалоллик ва ватанпарварлик ғояларини акс эттирувчи буюк роман.\n\n«Мутолаа» платформасида ушбу асарни профессионал актёрлар ижросидаги аудио китоб ва электрон китоб шаклида бепул тинглашингиз ва ўқишингиз мумкин.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Audio kitob', uz_cyr: 'Аудио китоб' },
    ],
  },
  {
    id: 'k-m2',
    title: {
      uz_lat: 'Kecha va kunduz (Audio & E-kitob)',
      uz_cyr: 'Кеча ва кундуз (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Abdulhamid Choʻlpon', uz_cyr: 'Абдулҳамид Чўлпон' },
    year: '1936',
    type: 'book',
    category: 'adabiyot',
    readTimeMinutes: 20,
    externalUrl: 'https://mutolaa.com/uz/book/kecha-va-kunduz',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Zebi va Akbarali mingboshi taqdiri orqali jamiyatdagi maʼrifatsizlik va erkka intilishni koʻrsatuvchi roman.',
      uz_cyr: 'Зеби ва Акбарали мингбоши тақдири орқали жамиятдаги маърифатсизлик ва эркка интилишни кўрсатувчи роман.',
    },
    content: {
      uz_lat: 'Choʻlponning «Kecha va kunduz» romani jadid adabiyotining eng yirik nasriy asarlaridan biridir. Asarda ayollar taqdiri, jaholat va maʼrifat toʻqnashuvi badiiy mahorat bilan tasvirlangan.\n\n«Mutolaa» platformasi orqali toʻliq audio va elektron shaklida oʻqishingiz mumkin.',
      uz_cyr: 'Чўлпоннинг «Кеча ва кундуз» романи жадид адабиётининг энг йирик насрий асарларидан биридир. Асарда аёллар тақдири, жаҳолат ва маърифат тўқнашуви бадиий маҳорат билан тасвирланган.\n\n«Мутолаа» платформаси орқали тўлиқ аудио ва электрон шаклида ўқишингиз мумкин.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Roman', uz_cyr: 'Роман' },
    ],
  },
  {
    id: 'k-m3',
    title: {
      uz_lat: 'Qatlnoma (Audio & E-kitob)',
      uz_cyr: 'Қатлнома (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Nabijon Boqiy', uz_cyr: 'Набижон Боқий' },
    year: 'Mutolaa',
    type: 'book',
    category: 'tarix',
    readTimeMinutes: 18,
    externalUrl: 'https://mutolaa.com/uz/book/qatlnoma',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Abdulla Qodiriy va jadid mutafakkirlarining qatagʻon davridagi fojiali taqdirini hujjatlar asosida yorituvchi asar.',
      uz_cyr: 'Абдулла Қодирий ва жадид мутафаккирларининг қатағон давридаги фожиали тақдирини ҳужжатлар асосида ёритувчи асар.',
    },
    content: {
      uz_lat: '«Qatlnoma» hujjatli qissasi jadid bobolarimizning millat ozodligi va maʼrifati yoʻlida chekkan mashaqqatlari, arxiv hujjatlari va tarixiy haqiqatlar haqida hikoya qiladi.\n\n«Mutolaa» platformasida audio va elektron shaklda mavjud.',
      uz_cyr: '«Қатлнома» ҳужжатли қиссаси жадид боболаримизнинг миллат озодлиги ва маърифати йўлида чеккан машаққатлари, архив ҳужжатлари ва тарихий ҳақиқатлар ҳақида ҳикоя қилади.\n\n«Мутолаа» платформасида аудио ва электрон шаклда мавжуд.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Tarix', uz_cyr: 'Тарих' },
    ],
  },
  {
    id: 'k-m4',
    title: {
      uz_lat: 'Hind sayyohining qissasi (Audio & E-kitob)',
      uz_cyr: 'Ҳинд сайёҳининг қиссаси (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
    year: '1911',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 14,
    externalUrl: 'https://mutolaa.com/uz/book/hind-sayyohining-qissasi',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Taʼlim, sogʻliqni saqlash va jamiyat islohotlari haqida hind sayyohi tilidan yozilgan tanqidiy-maʼrifiy asar.',
      uz_cyr: 'Таълим, соғлиқни сақлаш ва жамият ислоҳотлари ҳақида ҳинд сайёҳи тилидан ёзилган танқидий-маърифий асар.',
    },
    content: {
      uz_lat: 'Abdurauf Fitrat ushbu asarida Buxoro va Turkistondagi maktab, madrasa, tibbiyot va boshqaruv tizimini xolis sayyoh nigohi bilan tahlil qilib, zamonaviy ilm-fan zarurligini koʻrsatadi.\n\n«Mutolaa» platformasida audio va elektron shaklda taqdim etilgan.',
      uz_cyr: 'Абдурауф Фитрат ушбу асарида Бухоро ва Туркистондаги мактаб, мадраса, тиббиёт ва бошқарув тизимини холис сайёҳ нигоҳи билан таҳлил қилиб, замонавий илм-фан зарурлигини кўрсатади.\n\n«Мутолаа» платформасида аудио ва электрон шаклда тақдим этилган.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Maʼrifat', uz_cyr: 'Маърифат' },
    ],
  },
  {
    id: 'k-m5',
    title: {
      uz_lat: 'Abulfayzxon (Audio & E-kitob)',
      uz_cyr: 'Абулфайзхон (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
    year: '1924',
    type: 'book',
    category: 'tarix',
    readTimeMinutes: 12,
    externalUrl: 'https://mutolaa.com/uz/book/abulfayzxon',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Tarixiy fojea va adolatli davlat boshqaruvi haqidagi mashhur jadid dramasi.',
      uz_cyr: 'Тарихий фожеа ва адолатли давлат бошқаруви ҳақидаги машҳур жадид драмаси.',
    },
    content: {
      uz_lat: 'Fitratning «Abulfayzxon» dramasi XVIII asr Buxoro xonligidagi siyosiy inqiroz, xiyonat va adolatsizlikning halokatli oqibatlarini ochib beradi.\n\n«Mutolaa» platformasida audio va elektron shaklda mavjud.',
      uz_cyr: 'Фитратнинг «Абулфайзхон» драмаси XVIII аср Бухоро хонлигидаги сиёсий инқироз, хиёнат ва адолатсизликнинг ҳалокатли оқибатларини очиб беради.\n\n«Мутолаа» платформасида аудио ва электрон шаклда мавжуд.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Drama', uz_cyr: 'Драма' },
    ],
  },
  {
    id: 'k-m6',
    title: {
      uz_lat: 'Jinlar bazmi (Audio & E-kitob)',
      uz_cyr: 'Жинлар базми (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
    year: '1916',
    type: 'hikoya',
    category: 'adabiyot',
    readTimeMinutes: 7,
    externalUrl: 'https://mutolaa.com/uz/book/jinlar-bazmi',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Xurofot va qoʻrquv ustidan kuluvchi, tafakkurga chorlovchi mashhur jadid hikoyasi.',
      uz_cyr: 'Хурофот ва қўрқув устидан кулувчи, тафаккурга чорловчи машҳур жадид ҳикояси.',
    },
    content: {
      uz_lat: 'Abdulla Qodiriy «Jinlar bazmi» hikoyasida xalq orasidagi asossiz vahima va xurofotlarni nozik yumor bilan fosh etadi.\n\n«Mutolaa» platformasida audio va elektron kitob koʻrinishida mavjud.',
      uz_cyr: 'Абдулла Қодирий «Жинлар базми» ҳикоясида халқ орасидаги асоссиз ваҳима ва хурофотларни нозик юмор билан фош этади.\n\n«Мутолаа» платформасида аудио ва электрон китоб кўринишида мавжуд.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Hikoya', uz_cyr: 'Ҳикоя' },
    ],
  },
  {
    id: 'k-m7',
    title: {
      uz_lat: 'Eski maktab (Audio & E-kitob)',
      uz_cyr: 'Эски мактаб (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
    year: '1935',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 14,
    externalUrl: 'https://mutolaa.com/uz/book/eski-maktab',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Eski maktab taʼlim usullari va jadid maktablari islohotining tarixiy zaruratini koʻrsatuvchi qissa.',
      uz_cyr: 'Эски мактаб таълим усуллари ва жадид мактаблари ислоҳотининг тарихий заруратини кўрсатувчи қисса.',
    },
    content: {
      uz_lat: 'Sadriddin Ayniy «Eski maktab» asarida bolalik xotiralari asosida quruq yodlash va jismoniy jazoga asoslangan eski tizim kamchiliklarini ochib beradi hamda yangi usul taʼlimining afzalligini koʻrsatadi.\n\n«Mutolaa» platformasida audio va elektron shaklda mavjud.',
      uz_cyr: 'Садриддин Айний «Эски мактаб» асарида болалик хотиралари асосида қуруқ ёдлаш ва жисмоний жазога асосланган эски тизим камчиликларини очиб беради ҳамда янги усул таълимининг афзаллигини кўрсатади.\n\n«Мутолаа» платформасида аудио ва электрон шаклда мавжуд.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Pedagogika', uz_cyr: 'Педагогика' },
    ],
  },
  {
    id: 'k-m8',
    title: {
      uz_lat: 'Bir vafolik zaifaning xususida (Audio & E-kitob)',
      uz_cyr: 'Бир вафолик заифанинг хусусида (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
    year: '1914',
    type: 'article',
    category: 'axloq',
    readTimeMinutes: 8,
    externalUrl: 'https://mutolaa.com/uz/book/bir-vafolik-zaifaning-xususida',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Oila vafo, ayol qadri va ijtimoiy adolat haqida Behbudiyning ibratli asari.',
      uz_cyr: 'Оила вафо, аёл қадри ва ижтимоий адолат ҳақида Беҳбудийнинг ибратли асари.',
    },
    content: {
      uz_lat: 'Mahmudxoʻja Behbudiy ushbu asarida oilaviy sadoqat, ayollarga hurmat va jamiyatdagi axloqiy masʼuliyat masalalarini taʼsirchan tarzda yoritgan.\n\n«Mutolaa» platformasida audio va elektron shaklda taqdim etilgan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий ушбу асарида оилавий садоқат, аёлларга ҳурмат ва жамиятдаги ахлоқий масъулият масалаларини таъсирчан тарзда ёритган.\n\n«Мутолаа» платформасида аудио ва электрон шаклда тақдим этилган.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-m9',
    title: {
      uz_lat: 'Odob-axloq kitobi (Audio & E-kitob)',
      uz_cyr: 'Одоб-ахлоқ китоби (Аудио & Э-китоб)',
    },
    author: { uz_lat: 'Munavvarqori Abdurashidxonov', uz_cyr: 'Мунавварқори Абдурашидхонов' },
    year: '1912',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 10,
    externalUrl: 'https://mutolaa.com/uz/book/odob-axloq-kitobi',
    sourcePlatform: 'Mutolaa (Audio & E-kitob)',
    summary: {
      uz_lat: 'Bolalar va oʻquvchilarda goʻzal odob, halollik va vatanparvarlikni tarbiyalovchi jadid darsligi.',
      uz_cyr: 'Болалар ва ўқувчиларда гўзал одоб, ҳалоллик ва ватанпарварликни тарбияловчи жадид дарслиги.',
    },
    content: {
      uz_lat: 'Munavvarqori Abdurashidxonovning «Odob-axloq kitobi» yosh avlodga ota-ona, ustoz, doʻstlar va jamiyat oldidagi odob qoidalarini sodda va tushunarli tilda oʻrgatadi.\n\n«Mutolaa» platformasida toʻliq audio va elektron shaklda mavjud.',
      uz_cyr: 'Мунавварқори Абдурашидхоновнинг «Одоб-ахлоқ китоби» ёш авлодга ота-она, устоз, дўстлар ва жамият олдидаги одоб қоидаларини содда ва тушунарли тилда ўргатади.\n\n«Мутолаа» платформасида тўлиқ аудио ва электрон шаклда мавжуд.',
    },
    tags: [
      { uz_lat: 'Mutolaa', uz_cyr: 'Мутолаа' },
      { uz_lat: 'Odob', uz_cyr: 'Одоб' },
    ],
  },
  {
    id: 'k-an1',
    title: {
      uz_lat: 'Axloqi Nosiriy (1-maqola): Axloqni poklash va toʻrt fazilat',
      uz_cyr: 'Ахлоқи Носирий (1-мақола): Ахлоқни поклаш ва тўрт фазилат',
    },
    author: {
      uz_lat: 'Xoʻja Nosiriddin Tusiy (1201–1274)',
      uz_cyr: 'Хўжа Носириддин Тусий (1201–1274)',
    },
    year: '2022 (Buxoro nashri)',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 10,
    summary: {
      uz_lat: '«Axloqi Nosiriy»ning 1-maqolasi: insoniy nafs kamoloti, Hikmat, Shijoat, Iffat, Adolat fazilatlari hamda gʻazab, hasad va yolgʻonni davolash usullari.',
      uz_cyr: '«Ахлоқи Носирий»нинг 1-мақоласи: инсоний нафс камолоти, Ҳикмат, Шижоат, Иффат, Адолат фазилатлари ҳамда ғазаб, ҳасад ва ёлғонни даволаш усуллари.',
    },
    content: {
      uz_lat: 'Xoʻja Nosiriddin Tusiy «Axloqi Nosiriy»ning birinchi maqolasida inson axloqining poydevori boʻlgan 4 ta asosiy fazilatni bayon qiladi:\n\n1. Hikmat — aql va idrokning komilligi (zako, zehn oydinligi, diqqat, xotira, hozirjavoblik).\n2. Shijoat — gʻazab quvvatini aqlga boʻysundirish, matonat, hilm va tavoze.\n3. Iffat — hayo, halimlik, sabr, qanoat, viqor va saxovat.\n4. Adolat — barcha quvvatlarning oʻrtaligi va muvozanati (sadoqat, vafo, rahmdillik, insof).\n\nNafsiy xastaliklar muolajasi: Tusiy gʻazab, qoʻrqoqlik, vahima, tanballik, qaygʻu va hasadni «ruhiy xastaliklar» deb atab, ularni ilm, sabr va oʻz-oʻzini taftish qilish orqali davolash yoʻllarini koʻrsatadi.',
      uz_cyr: 'Хўжа Носириддин Тусий «Ахлоқи Носирий»нинг биринчи мақоласида инсон ахлоқининг пойдевори бўлган 4 та асосий фазилатни баён қилади:\n\n1. Ҳикмат — ақл ва идрокнинг комиллиги (зако, зеҳн ойдинлиги, диққат, хотира, ҳозиржавоблик).\n2. Шижоат — ғазаб қувватини ақлга бўйсундириш, матонат, ҳилм ва тавозе.\n3. Иффат — ҳаё, ҳалимлик, сабр, қаноат, виқор ва саховат.\n4. Адолат — барча қувватларнинг ўрталиги ва мувозанати (садоқат, вафо, раҳмдиллик, инсоф).\n\nНафсий хасталиклар муолажаси: Тусий ғазаб, қўрқоқлик, ваҳима, танбаллик, қайғу ва ҳасадни «руҳий хасталиклар» деб атаб, уларни илм, сабр ва ўз-ўзини тафтиш қилиш орқали даволаш йўлларини кўрсатади.',
    },
    tags: [
      { uz_lat: 'Axloqi Nosiriy', uz_cyr: 'Ахлоқи Носирий' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-an2',
    title: {
      uz_lat: 'Axloqi Nosiriy (2-maqola): Avlod tarbiyasi va ota-ona haqqi',
      uz_cyr: 'Ахлоқи Носирий (2-мақола): Авлод тарбияси ва ота-она ҳаққи',
    },
    author: {
      uz_lat: 'Xoʻja Nosiriddin Tusiy',
      uz_cyr: 'Хўжа Носириддин Тусий',
    },
    year: '2022 (Buxoro nashri)',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 11,
    summary: {
      uz_lat: 'Oilada bola tarbiyasi, hayo tuygʻusini asrash, jazolash emas tushuntirish va ragʻbatlantirish, qobiliyatga qarab kasb-hunar oʻrgatish qoidalari.',
      uz_cyr: 'Оилада бола тарбияси, ҳаё туйғусини асраш, жазолаш эмас тушунтириш ва рағбатлантириш, қобилиятга қараб касб-ҳунар ўргатиш қоидалари.',
    },
    content: {
      uz_lat: 'Ikkinchi maqolaning «Avlod boqib tarbiya etmoq» faslida Tusiy zamonaviy pedagogika uchun oltin qoidalarni yozadi:\n\n• Bolada eng avval hayo va uyalish alomatlari koʻrinadi — bu uning oliyjanoblik isteʼdodidan dalolatdir.\n• Bolani pul va quruq maqtanchoqlik bilan emas, aqlga va idrokka taʼsir etuvchi tushuntirish bilan tarbiyalash lozim.\n• Yaxshi ish qilganda darhol maqtab ragʻbatlantirish, xato qilganda esa har daqiqa urushmasdan, xatosini muloyim tushuntirish kerak (haddan ortiq taqiq oʻjarlikni kuchaytiradi).\n• Har bir bolaning tabiiy moyilligi va qobiliyatini aniqlab, oʻziga mos kasb va fanga yoʻnaltirish zarur.\n• Ota-onaning haqqi uch narsa bilan ado etiladi: yurakdan sevish va itoat, moddiy koʻmak, hamda dunyo-oxirat saodati uchun xayrixohlik.',
      uz_cyr: 'Иккинчи мақоланинг «Авлод боқиб тарбия этмоқ» фаслида Тусий замонавий педагогика учун олтин қоидаларни ёзади:\n\n• Болада энг аввал ҳаё ва уялиш аломатлари кўринади — бу унинг олийжаноблик истеъдодидан далолатдир.\n• Болани пул ва қуруқ мақтанчоқлик билан эмас, ақлга ва идрокка таъсир этувчи тушунтириш билан тарбиялаш лозим.\n• Яхши иш қилганда дарҳол мақтаб рағбатлантириш, хато қилганда эса ҳар дақиқа урушмасдан, хатосини мулойим тушунтириш керак (ҳаддан ортиқ тақиқ ўжарликни кучайтиради).\n• Ҳар бир боланинг табиий мойиллиги ва қобилиятини аниқлаб, ўзига мос касб ва фанга йўналтириш зарур.\n• Ота-онанинг ҳаққи уч нарса билан адо этилади: юракдан севиш ва итоат, моддий кўмак, ҳамда дунё-охират саодати учун хайрихоҳлик.',
    },
    tags: [
      { uz_lat: 'Tarbiya', uz_cyr: 'Тарбия' },
      { uz_lat: 'Oila', uz_cyr: 'Оила' },
    ],
  },
  {
    id: 'k-an3',
    title: {
      uz_lat: 'Axloqi Nosiriy: Soʻz aytmoq, oʻtirib-turmoq va muomala odobi',
      uz_cyr: 'Ахлоқи Носирий: Сўз айтмоқ, ўтириб-турмоқ ва муомала одоби',
    },
    author: {
      uz_lat: 'Xoʻja Nosiriddin Tusiy',
      uz_cyr: 'Хўжа Носириддин Тусий',
    },
    year: '2022 (Buxoro nashri)',
    type: 'article',
    category: 'metodika',
    readTimeMinutes: 7,
    summary: {
      uz_lat: 'Nutq madaniyati («Ikki eshitib, bir gapir»), suhbatdoshning soʻzini boʻlmaslik, majlis odobi va shogird-ustoz muloqot meʼyorlari.',
      uz_cyr: 'Нутқ маданияти («Икки эшитиб, бир гапир»), суҳбатдошнинг сўзини бўлмаслик, мажлис одоби ва шогирд-устоз мулоқот меъёрлари.',
    },
    content: {
      uz_lat: 'Tusiy «Soʻz aytmoq qoidalari» boʻlimida nutq va muloqot madaniyatining asosiy mezonlarini keltiradi:\n\n1. Koʻp gapirmang, boshqaning soʻzini yarmidan kesmang.\n2. Boshqadan soʻralgan savolga talashib javob bermang; fikrni avval miyada pishitib, keyin ayting.\n3. Kattalar bilan suhbatda kinoya ishlatmang, na haddan tashqari baland, na juda past ovozda gapiring.\n4. Bahs-munozarada raqibingiz haq ekanini koʻrsangiz, qaysarlik qilmay haqiqatni tan oling.\n5. Faylasuf hikmati: «Menga ikki quloq va bir til beribdilar — yaʼni ikki eshitib, bir gapir!»',
      uz_cyr: 'Тусий «Сўз айтмоқ қоидалари» бўлимида нутқ ва мулоқот маданиятининг асосий мезонларини келтиради:\n\n1. Кўп гапирманг, бошқанинг сўзини ярмидан кесманг.\n2. Бошқадан сўралган саволга талашиб жавоб берманг; фикрни аввал мияда пишитиб, кейин айтинг.\n3. Катталар билан суҳбатда киноя ишлатманг, на ҳаддан ташқари баланд, на жуда паст овозда гапиринг.\n4. Баҳс-мунозарада рақибингиз ҳақ эканини кўрсангиз, қайсарлик қилмай ҳақиқатни тан олинг.\n5. Файласуф ҳикмати: «Менга икки қулоқ ва бир тил берибдилар — яъни икки эшитиб, бир гапир!»',
    },
    tags: [
      { uz_lat: 'Nutq odobi', uz_cyr: 'Нутқ одоби' },
      { uz_lat: 'Metodika', uz_cyr: 'Методика' },
    ],
  },
  {
    id: 'k-an4',
    title: {
      uz_lat: 'Axloqi Nosiriy (3-maqola): Jamoa, sadoqat, muallim qadri va Aflotun vasiyatlari',
      uz_cyr: 'Ахлоқи Носирий (3-мақола): Жамоа, садоқат, муаллим қадри ва Афлотун васиятлари',
    },
    author: {
      uz_lat: 'Xoʻja Nosiriddin Tusiy',
      uz_cyr: 'Хўжа Носириддин Тусий',
    },
    year: '2022 (Buxoro nashri)',
    type: 'book',
    category: 'tarix',
    readTimeMinutes: 10,
    summary: {
      uz_lat: 'Jamiyat boshqaruvi, doʻstlik va sadoqat mezonlari, muallimning maʼnaviy maqomi hamda Aflotunning shogirdi Aristotelga vasiyatlari.',
      uz_cyr: 'Жамият бошқаруви, дўстлик ва садоқат мезонлари, муаллимнинг маънавий мақоми ҳамда Афлотуннинг шогирди Аристотелга васиятлари.',
    },
    content: {
      uz_lat: 'Uchinchi maqolada jamiyatshunoslik, adolatli boshqaruv va ustozlik maqomi chuqur yoritilgan:\n\n• Muallimning maqomi: «Haqiqatan, muallim — ruhiy otadir». Iskandardek hukmdordan «Otangni koʻp sevasanmi yoki muallimingni?» deb soʻraganlarida: «Muallimni! Otam meni foniy dunyoga keltirgandir, muallimim esa menga abadiyat baxsh etgandir», — deb javob bergan.\n• Doʻstlik va sadoqat: «Eng qiyin va og‘ir kunlarda insonning qo‘lidan tutgan, dodiga yetgan — do‘stdir». Do‘stdan bilim va maʼrifatni ayamaslik lozim.\n• Aflotun vasiyatlari: «Har kecha uxlashdan avval o‘zingdan uch narsani so‘ra: bugun xato qilmadimmi, biror xayrli ishni bajarmay qolmadimmi, qaysi ishda beparvolik qilib fursatni boy berdim?»',
      uz_cyr: 'Учинчи мақолада жамиятшунослик, адолатли бошқарув ва устозлик мақоми чуқур ёритилган:\n\n• Муаллимнинг мақоми: «Ҳақиқатан, муаллим — руҳий отадир». Искандардек ҳукмдордан «Отангни кўп севасанми ёки муаллимингни?» деб сўраганларида: «Муаллимни! Отам мени фоний дунёга келтиргандир, муаллимим эса менга абадият бахш этгандир», — деб жавоб берган.\n• Дўстлик ва садоқат: «Энг қийин ва оғир кунларда инсоннинг қўлидан тутган, додига етган — дўстдир». Дўстдан билим ва маърифатни аямаслик лозим.\n• Афлотун васиятлари: «Ҳар кеча ухлашдан аввал ўзингдан уч нарсани сўра: бугун хато қилмадимми, бирор хайрли ишни бажармай қолмадимми, қайси ишда бепарволик қилиб фурсатни бой бердим?»',
    },
    tags: [
      { uz_lat: 'Axloqi Nosiriy', uz_cyr: 'Ахлоқи Носирий' },
      { uz_lat: 'Muallim qadri', uz_cyr: 'Муаллим қадри' },
    ],
  },
  {
    id: 'k-rn1',
    title: {
      uz_lat: 'Rahbari najot (Najot yoʻli): Ilm, aql va jamiyat taraqqiyoti',
      uz_cyr: 'Раҳбари нажот (Нажот йўли): Илм, ақл ва жамият тараққиёти',
    },
    author: {
      uz_lat: 'Abdurauf Fitrat',
      uz_cyr: 'Абдурауф Фитрат',
    },
    year: '1915 (Tanlangan asarlar, V jild, 2010)',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 11,
    externalUrl:
      'https://ziyouz.com/books/adabiyotshunoslik/Abdurauf%20Fitrat.%20Tanlangan%20asarlar.%205-jild.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Fitratning «Ahvolimiz bayonida» muqaddimasi hamda aql, ilm-maʼrifat va saʼy-harakat orqali millatni tushkunlikdan qutqarish gʻoyalari.',
      uz_cyr:
        'Фитратнинг «Аҳволимиз баёнида» муқаддимаси ҳамда ақл, илм-маърифат ва саъй-ҳаракат орқали миллатни тушкунликдан қутқариш ғоялари.',
    },
    content: {
      uz_lat:
        'Abdurauf Fitrat «Rahbari najot» («Najot yoʻli», 1332 hijriy) asarida Turkistonning tushkunlikka tushish sabablarini ilmsizlik, tanballik va harakatsizlikda koʻradi.\n\n• «Alloh bergan neʼmatlarning eng buyugi AQLdir»: Aql insonni haqni botildan, foydalini zarardan ajratish uchun berilgan ilohiy nurdir.\n• Ajdodlarimiz ilmning asosiy mohiyatini chuqur anglab, undan amalda foydalanganlar (Forobiy, Buxoriy, Ibn Sino, Ulugʻbeklar merosi).\n• Quruq taqlid va chor-devor ichidagi befoyda bahslar emas, balki hayotga va jamiyat taraqqiyotiga xizmat qiluvchi tirik ilm najot yoʻlidir.',
      uz_cyr:
        'Абдурауф Фитрат «Раҳбари нажот» («Нажот йўли», 1332 ҳижрий) асарида Туркистоннинг тушкунликка тушиш сабабларини илмсизлик, танбаллик ва ҳаракатсизликда кўради.\n\n• «Аллоҳ берган неъматларнинг энг буюги АҚЛдир»: Ақл инсонни ҳақни ботилдан, фойдалини зарардан ажратиш учун берилган илоҳий нурдир.\n• Аждодларимиз илмнинг асосий моҳиятини чуқур англаб, ундан амалда фойдаланганлар (Форобий, Бухорий, Ибн Сино, Улуғбеклар мероси).\n• Қуруқ тақлид ва чор-девор ичидаги бефойда баҳслар эмас, балки ҳаётга ва жамият тараққиётига хизмат қилувчи тирик илм нажот йўлидир.',
    },
    tags: [
      { uz_lat: 'Rahbari najot', uz_cyr: 'Раҳбари нажот' },
      { uz_lat: 'Pedagogika', uz_cyr: 'Педагогика' },
    ],
  },
  {
    id: 'k-rn2',
    title: {
      uz_lat: 'Rahbari najot: Axloqiy kamolot, saʼy-harakat va oilaviy burch',
      uz_cyr: 'Раҳбари нажот: Ахлоқий камолот, саъй-ҳаракат ва оилавий бурч',
    },
    author: {
      uz_lat: 'Abdurauf Fitrat',
      uz_cyr: 'Абдурауф Фитрат',
    },
    year: '1915 (Tanlangan asarlar, V jild, 2010)',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 10,
    externalUrl:
      'https://ziyouz.com/books/adabiyotshunoslik/Abdurauf%20Fitrat.%20Tanlangan%20asarlar.%205-jild.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Asardagi axloqiy poklik, oʻz-oʻzini isloh qilish, halol mehnat va yoshlarni masʼuliyatli shaxs sifatida tarbiyalash tamoyillari.',
      uz_cyr:
        'Асардаги ахлоқий поклик, ўз-ўзини ислоҳ қилиш, ҳалол меҳнат ва ёшларни масъулиятли шахс сифатида тарбиялаш тамойиллари.',
    },
    content: {
      uz_lat:
        'Fitrat inson saodatini tashqi sabablardan emas, balki insonning oʻz amali, axloqi va gʻayratidan izlashga chaqiradi:\n\n1. Oʻz-oʻzini oʻzgartirish: Har qanday qavm oʻz axloqini va niyatini tuzatmas ekan, ahvoli oʻzgarmaydi.\n2. Axloq va aql birligi: Ilm axloqsiz boʻlsa foyda bermaydi, axloq esa ilm bilan mustahkamlanadi.\n3. Zamonaviy darsda qoʻllash: Oʻquvchilarda «taqdirga tashlab qoʻyish» emas, faol masʼuliyat, tanqidiy fikrlash va tashabbuskorlikni shakllantirish.',
      uz_cyr:
        'Фитрат инсон саодатини ташқи сабаблардан эмас, балки инсоннинг ўз амали, ахлоқи ва ғайратидан излашга чақиради:\n\n1. Ўз-ўзини ўзгартириш: Ҳар қандай қавм ўз ахлоқини ва ниятини тузатмас экан, аҳволи ўзгармайди.\n2. Ахлоқ ва ақл бирлиги: Илм ахлоқсиз бўлса фойда бермайди, ахлоқ эса илм билан мустаҳкамланади.\n3. Замонавий дарсда қўллаш: Ўқувчиларда «тақдирга ташлаб қўйиш» эмас, фаол масъулият, танқидий фикрлаш ва ташаббускорликни шакллантириш.',
    },
    tags: [
      { uz_lat: 'Rahbari najot', uz_cyr: 'Раҳбари нажот' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-am1',
    title: {
      uz_lat: 'Axloqi muhsiniy: 40 axloqiy fazilat va odob maktabi',
      uz_cyr: 'Ахлоқи муҳсиний: 40 ахлоқий фазилат ва одоб мактаби',
    },
    author: {
      uz_lat: 'Husayn Voiz Koshifiy',
      uz_cyr: 'Ҳусайн Воиз Кошифий',
    },
    year: '1495 (Mumtoz nashr)',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 12,
    externalUrl:
      'https://n.ziyouz.com/books/axloq_va_odob/Husayn%20Voiz%20Koshifiy.%20Axloqi%20muhsiniy.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        '40 bobdan iborat mumtoz axloqiy-tarbiyaviy asar: hayo, adab, sabr, shukr, himmat, adolat, afv, hilm, shafqat, vafo va sidq haqida.',
      uz_cyr:
        '40 бобдан иборат мумтоз ахлоқий-тарбиявий асар: ҳаё, адаб, сабр, шукр, ҳиммат, адолат, афв, ҳилм, шафқат, вафо ва сидқ ҳақида.',
    },
    content: {
      uz_lat:
        'Husayn Voiz Koshifiyning «Axloqi muhsiniy» asari Sharq axloq ilmining eng nodir qoʻllanmalaridan biridir. Asar 40 bobga boʻlinib, har bir bobda hayotiy hikoyatlar orqali bir fazilat yoritiladi:\n\n• Ixlos, shukr, sabr va rizo — ruhiy barqarorlik asosi.\n• Hayo, iffat va adab — insoniy ziynatning eng goʻzal koʻrinishi.\n• Himmat, azm va jidd-u jahd — maqsad sari qatʼiyat bilan intilish.\n• Adolat, afv, hilm (muloyimlik) va shafqat — ustoz va rahbar uchun eng muhim fazilatlar.\n• Vafo, sidq (rostgoʻylik), mashvarat va farosat — jamoaviy hamkorlik va ishonch poydevori.',
      uz_cyr:
        'Ҳусайн Воиз Кошифийнинг «Ахлоқи муҳсиний» асари Шарқ ахлоқ илмининг энг нодир қўлланмаларидан биридир. Асар 40 бобга бўлиниб, хар бир бобда ҳаётий ҳикоятлар орқали бир фазилат ёритилади:\n\n• Ихлос, шукр, сабр ва ризо — руҳий барқарорлик асоси.\n• Ҳаё, иффат ва адаб — инсоний зийнатнинг энг гўзал кўриниши.\n• Ҳиммат, азм ва жидд-у жаҳд — мақсад сари қатъият билан интилиш.\n• Адолат, афв, ҳилм (мулойимлик) ва шафқат — устоз ва раҳбар учун энг муҳим фазилатлар.\n• Вафо, сидқ (ростгўйлик), машварат ва фаросат — жамоавий ҳамкорлик ва ишонч пойдевори.',
    },
    tags: [
      { uz_lat: 'Axloqi muhsiniy', uz_cyr: 'Ахлоқи муҳсиний' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-fo1',
    title: {
      uz_lat: 'Fozil odamlar shahri: Baxt-saodat va komil jamiyat falsafasi',
      uz_cyr: 'Фозил одамлар шаҳри: Бахт-саодат ва комил жамият фалсафаси',
    },
    author: {
      uz_lat: 'Abu Nasr Forobiy',
      uz_cyr: 'Абу Наср Форобий',
    },
    year: 'X asr (Toshkent nashri)',
    type: 'book',
    category: 'falsafa',
    readTimeMinutes: 12,
    externalUrl:
      'https://www.ziyouz.com/books/axloq_va_odob/Abu%20Nasr%20Forobiy.%20Fozil%20odamlar%20shahri.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Forobiyning fozil jamiyat, oʻzaro yordam, baxt-saodatga erishish hamda donishmand rahbar va ustozda boʻlishi shart 12 fazilat haqidagi taʼlimoti.',
      uz_cyr:
        'Форобийнинг фозил жамият, ўзаро ёрдам, бахт-саодатга эришиш ҳамда донишманд раҳбар ва устозда бўлиши шарт 12 фазилат ҳақидаги таълимоти.',
    },
    content: {
      uz_lat:
        '«Muallimi soniy» Abu Nasr Forobiy «Fozil odamlar shahri» asarida insonning yakka holda kamolotga yeta olmasligini, faqat oʻzaro hamkorlik va maʼrifatli jamiyatda baxt-saodatga erishishini isbotlaydi.\n\nFozil jamiyat ustoz va rahbarida boʻlishi zarur asosiy sifatlar:\n1. Sogʻlom aql va nozik farosat.\n2. Kuchli xotira va nutq ravonligi (fikrni aniq yetkazish).\n3. Ilm-maʼrifatga muhabbat va oʻrganishdan charchamaslik.\n4. Rostgoʻylikni sevish va yolgʻondan nafratlanish.\n5. Adolatparvarlik, nafsi toʻqlik va ezgu ishlarda qatʼiyat.',
      uz_cyr:
        '«Муаллими соний» Абу Наср Форобий «Фозил одамлар шаҳри» асарида инсоннинг якка ҳолда камолотга ета олмаслигини, фақат ўзаро ҳамкорлик ва маърифатли жамиятда бахт-саодатга эришишини исботлайди.\n\nФозил жамият устоз ва раҳбарида бўлиши зарур асосий сифатлар:\n1. Соғлом ақл ва нозик фаросат.\n2. Кучли хотира ва нутқ равонлиги (фикрни аниқ етказиш).\n3. Илм-маърифатга муҳаббат ва ўрганишдан чарчамаслик.\n4. Ростгўйликни севиш ва ёлғондан нафратланиш.\n5. Адолатпарварлик, нафси тўқлик ва эзгу ишларда қатъият.',
    },
    tags: [
      { uz_lat: 'Forobiy', uz_cyr: 'Форобий' },
      { uz_lat: 'Falsafa', uz_cyr: 'Фалсафа' },
    ],
  },
  {
    id: 'k-fo2',
    title: {
      uz_lat: 'Forobiy: Ilmlarning kelib chiqishi va taʼlim-tarbiya hikmatlari',
      uz_cyr: 'Форобий: Илмларнинг келиб чиқиши ва таълим-тарбия ҳикматлари',
    },
    author: {
      uz_lat: 'Abu Nasr Forobiy',
      uz_cyr: 'Абу Наср Форобий',
    },
    year: 'X asr (Toshkent nashri)',
    type: 'article',
    category: 'pedagogika',
    readTimeMinutes: 9,
    externalUrl:
      'https://www.ziyouz.com/books/axloq_va_odob/Abu%20Nasr%20Forobiy.%20Fozil%20odamlar%20shahri.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Forobiyning taʼlim (soʻz va tushuntirish) hamda tarbiya (xalq va oʻquvchilarda axloqiy odatlarni shakllantirish) metodikasi.',
      uz_cyr:
        'Форобийнинг таълим (сўз ва тушунтириш) ҳамда тарбия (халқ ва ўқувчиларда ахлоқий одатларни шакллантириш) методикаси.',
    },
    content: {
      uz_lat:
        'Forobiy taʼlim va tarbiyani bir-biridan ajratib, ammo uzviy bogʻliq jarayon sifatida taʼriflaydi:\n\n• Taʼlim — faqat soʻz va oʻrgatish orqali nazariy bilimlarni berishdir.\n• Tarbiya — amaliy koʻnikma, yaxshi xulq va foydali odatlarni sabr bilan singdirishdir.\n• Ragʻbat va majburlash: Agar oʻquvchi oʻz ixtiyori bilan oʻrganishga intilsa — muloyimlik va ragʻbat yetarli; aks holda qatʼiyat va intizom bilan toʻgʻri yoʻlga solinadi.\n• Mantiq va til ilmi barcha fanlarni toʻgʻri tushunishning kalitidir.',
      uz_cyr:
        'Форобий таълим ва тарбияни бир-биридан ажратиб, аммо узвий боғлиқ жараён сифатида таърифлайди:\n\n• Таълим — фақат сўз ва ўргатиш орқали назарий билимларни беришдир.\n• Тарбия — амалий кўникма, яхши хулқ ва фойдали одатларни сабр билан сингдиришдир.\n• Рағбат ва мажбурлаш: Агар ўқувчи ўз ихтиёри билан ўрганишга интилса — мулойимлик ва рағбат етарли; акс ҳолда қатъият ва интизом билан тўғри йўлга солинади.\n• Мантиқ ва тил илми барча фанларни тўғри тушунишнинг калитидир.',
    },
    tags: [
      { uz_lat: 'Forobiy', uz_cyr: 'Форобий' },
      { uz_lat: 'Pedagogika', uz_cyr: 'Педагогика' },
    ],
  },
  {
    id: 'k-qb1',
    title: {
      uz_lat: 'Qutadgʻu bilig (Saodatga eltuvchi bilim)',
      uz_cyr: 'Қутадғу билиг (Саодатга элтувчи билим)',
    },
    author: {
      uz_lat: 'Yusuf Xos Hojib',
      uz_cyr: 'Юсуф Хос Ҳожиб',
    },
    year: '1069 (Milliy kutubxona)',
    type: 'book',
    category: 'adabiyot',
    readTimeMinutes: 11,
    externalUrl: 'https://qr.natlib.uz/book/get/608',
    sourcePlatform: 'Natlib.uz',
    summary: {
      uz_lat:
        'Toʻrt asosiy timsol — Adolat (Kuntugʻdi), Davlat (Oytoʻldi), Aql (Oʻgdulmish) va Qanoat (Oʻzgʻurmish) orqali komil inson va jamiyat tarbiyasi.',
      uz_cyr:
        'Тўрт асосий тимсол — Адолат (Кунтуғди), Давлат (Ойтўлди), Ақл (Ўгдулмиш) ва Қаноат (Ўзғурмиш) орқали комил инсон ва жамият тарбияси.',
    },
    content: {
      uz_lat:
        'XI asrda yaratilgan «Qutadgʻu bilig» turkiy xalqlar axloqiy va pedagogik tafakkurining shoh asaridir.\n\nAsarning asosiy gʻoyalari:\n1. Bilim va aql qadri: «Bilim birla bilsa, uqush birla uq» — insonning ulugʻligi uning ilmi va aqlidadir.\n2. Til odobi: «Boshga yetadigan koʻp balolar til tufaylidir» — soʻzni oʻylab, kamtarona va rost gapirish.\n3. Adolat va halollik: Har qanday boshqaruv va ustozlikning asosiy mezoni — begʻaraz adolatdir.\n4. Farzand tarbiyasi: Bolaga yoshlikdan ilm, hunar va goʻzal odob oʻrgatish ota-onaning eng oliy burchidir.',
      uz_cyr:
        'XI асрда яратилган «Қутадғу билиг» туркий халқлар ахлоқий ва педагогик тафаккурининг шоҳ асаридир.\n\nАсарнинг асосий ғоялари:\n1. Билим ва ақл қадри: «Билим бирла билса, уқуш бирла уқ» — инсоннинг улуғлиги унинг илми ва ақлидадир.\n2. Тил одоби: «Бошга етадиган кўп балолар тил туфайлидир» — сўзни ўйлаб, камтарона ва рост гапириш.\n3. Адолат ва ҳалоллик: Ҳар қандай бошқарув ва устозликнинг асосий мезони — беғараз адолатдир.\n4. Фарзанд тарбияси: Болага ёшликдан илм, ҳунар ва гўзал одоб ўргатиш ота-онанинг энг олий бурчидир.',
    },
    tags: [
      { uz_lat: 'Qutadgʻu bilig', uz_cyr: 'Қутадғу билиг' },
      { uz_lat: 'Adabiyot', uz_cyr: 'Адабиёт' },
    ],
  },
  {
    id: 'k-qn1',
    title: {
      uz_lat: 'Qobusnoma: Ota nasihatlari va hayotiy axloq qoidalari',
      uz_cyr: 'Қобуснома: Ота насиҳатлари ва ҳаётий ахлоқ қоидалари',
    },
    author: {
      uz_lat: 'Kaykovus (Unsurulmaoniy)',
      uz_cyr: 'Кайковус (Унсурулмаоний)',
    },
    year: '1082 (Milliy kutubxona)',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 10,
    externalUrl: 'https://qr.natlib.uz/book/get/540',
    sourcePlatform: 'Natlib.uz',
    summary: {
      uz_lat:
        '44 bobdan iborat pandnoma: ota-onani hurmat qilish, ilm oʻrganish, nutq odobi, doʻst tanlash, halol mehnat va farzand tarbiyasi haqida.',
      uz_cyr:
        '44 бобдан иборат панднома: ота-онани ҳурмат қилиш, илм ўрганиш, нутқ одоби, дўст танлаш, ҳалол меҳнат ва фарзанд тарбияси ҳақида.',
    },
    content: {
      uz_lat:
        'Kaykovus oʻgʻli Gilonshohga bagʻishlab yozgan «Qobusnoma» asari Sharq pedagogikasining amaliy dasturidir.\n\nMuhim pedagogik va axloqiy oʻgitlar:\n• Ota-ona haqqi: Ota-onani ranjitmaslik va ularga chin dildan xizmat qilish saodat kalitidir.\n• Soʻz odobi: «Bilib gapir, bilmagan narsangni gapirma; koʻp tingla, oz soʻzla».\n• Hunar va ilm: «Mol-dunyo yoʻqolishi mumkin, lekin hunar va ilm doimo inson bilan qoladi».\n• Farzand tarbiyasi: Bolani nazorat va mehr bilan ulgʻaytirish, unga halol kasb va adab oʻrgatish.',
      uz_cyr:
        'Кайковус ўғли Гилоншоҳга бағишлаб ёзган «Қобуснома» асари Шарқ педагогикасининг амалий дастуридир.\n\nМуҳим педагогик ва ахлоқий ўгитлар:\n• Ота-она ҳаққи: Ота-онани ранжитмаслик ва уларга чин дилдан хизмат қилиш саодат калитидир.\n• Сўз одоби: «Билиб гапир, билмаган нарсангни гапирма; кўп тингла, оз сўзла».\n• Ҳунар ва илм: «Мол-дунё йўқолиши мумкин, лекин ҳунар ва илм доимо инсон билан қолади».\n• Фарзанд тарбияси: Болани назорат ва меҳр билан улғайтириш, унга ҳалол касб ва адаб ўргатиш.',
    },
    tags: [
      { uz_lat: 'Qobusnoma', uz_cyr: 'Қобуснома' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-mq1',
    title: {
      uz_lat: 'Mahbub ul-qulub (1-qism): Insonlar tabaqasi va ustoz odobi',
      uz_cyr: 'Маҳбуб ул-қулуб (1-қисм): Инсонлар табақаси ва устоз одоби',
    },
    author: {
      uz_lat: 'Alisher Navoiy',
      uz_cyr: 'Алишер Навоий',
    },
    year: '1500 (Ziyouz nashri)',
    type: 'book',
    category: 'adabiyot',
    readTimeMinutes: 11,
    externalUrl:
      'https://ziyouz.com/books/alisher_navoiy_asarlari/Alisher%20Navoiy.%20Mahbubul%20qulub.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Navoiyning «Mahbub ul-qulub» 1-qismi (40 fasl): olimlar, mudarrislar, maktabdor ustozlar, tabiblar va jamiyat tabaqalarining axloqiy mezonlari.',
      uz_cyr:
        'Навоийнинг «Маҳбуб ул-қулуб» 1-қисми (40 фасл): олимлар, мударрислар, мактабдор устозлар, табиблар ва жамият табақаларининг ахлоқий мезонлари.',
    },
    content: {
      uz_lat:
        'Alisher Navoiy hayotining oxirida yozgan «Mahbub ul-qulub» («Qalblar sevgilisi») asarining birinchi qismida jamiyatdagi turli kasb va tabaqalar axloqini tahlil qiladi.\n\n• Haqiqiy olim va mudarris: Ilmi bilan amal qiladigan, taʼmagirlikdan yiroq, shogirdiga mehribon va sabrli ustoz.\n• Maktabdor (boshlangʻich sinf oʻqituvchisi): Bolalar bilan ishlash mashaqqatini koʻtaruvchi, toshdan gul undiruvchi zot sifatida ulugʻlanadi.\n• Ota-ona va ustoz haqqi: «Haq yoʻlida kim senga bir harf oʻqitmish ranj ila, Aylamak boʻlmas ado oning haqin yuz ganj ila».',
      uz_cyr:
        'Алишер Навоий ҳаётининг охирида ёзган «Маҳбуб ул-қулуб» («Қалблар севгилиси») асарининг биринчи қисмида жамиятдаги турли касб ва табақалар ахлоқини таҳлил қилади.\n\n• Ҳақиқий олим ва мударрис: Илми билан амал қиладиган, таъмагирликдан йироқ, шогирдига меҳрибон ва сабрли устоз.\n• Мактабдор (бошланғич синф ўқитувчиси): Болалар билан ишлаш машаққатини кўтарувчи, тошдан гул ундирувчи зот сифатида улуғланади.\n• Ота-она ва устоз ҳаққи: «Ҳақ йўлида ким сенга бир ҳарф ўқитмиш ранж ила, Айламак бўлмас адо онинг ҳақин юз ганж ила».',
    },
    tags: [
      { uz_lat: 'Mahbub ul-qulub', uz_cyr: 'Маҳбуб ул-қулуб' },
      { uz_lat: 'Adabiyot', uz_cyr: 'Адабиёт' },
    ],
  },
  {
    id: 'k-mq2',
    title: {
      uz_lat: 'Mahbub ul-qulub (2–3-qismlar): Axloqiy fazilatlar va tanbehlar',
      uz_cyr: 'Маҳбуб ул-қулуб (2–3-қисмлар): Ахлоқий фазилатлар ва танбеҳлар',
    },
    author: {
      uz_lat: 'Alisher Navoiy',
      uz_cyr: 'Алишер Навоий',
    },
    year: '1500 (Ziyouz nashri)',
    type: 'book',
    category: 'axloq',
    readTimeMinutes: 10,
    externalUrl:
      'https://ziyouz.com/books/alisher_navoiy_asarlari/Alisher%20Navoiy.%20Mahbubul%20qulub.pdf',
    sourcePlatform: 'Ziyouz.com',
    summary: {
      uz_lat:
        'Asarning 2-qismidagi 10 axloqiy bob (Qanoat, Sabr, Tavozuʼ, Rizo va b.) hamda 3-qismidagi 127 hikmatli tanbeh va maqollar.',
      uz_cyr:
        'Асарнинг 2-қисмидаги 10 ахлоқий боб (Қаноат, Сабр, Тавозуъ, Ризо ва б.) ҳамда 3-қисмидаги 127 ҳикматли танбеҳ ва мақоллар.',
    },
    content: {
      uz_lat:
        '«Mahbub ul-qulub»ning ikkinchi qismida inson qalbini poklovchi 10 ta fazilat — Tavba, Zuhd, Tavakkul, Qanoat, Sabr, Tavozuʼ, Zikr, Tavajjuh, Rizo va Ishq tahlil qilinadi.\n\nUchinchi qismda esa 127 ta qisqa va loʻnda tanbehlar berilgan:\n• «Oz-oz oʻrganib dono boʻlur, qatra-qatra yigʻilib daryo boʻlur».\n• «Tiliga ixtiyorsiz — eliga eʼtiborsiz».\n• «Vafosizda hayo yoʻq, hayosizda vafo yoʻq».\n• «Kamtarlik — ulugʻlik ziynati, takabburlik — razolat nishonasi».',
      uz_cyr:
        '«Маҳбуб ул-қулуб»нинг иккинчи қисмида инсон қалбини покловчи 10 та фазилат — Тавба, Зуҳд, Таваккул, Қаноат, Сабр, Тавозуъ, Зикр, Таважжуҳ, Ризо ва Ишқ таҳлил қилинади.\n\nУчинчи қисмда эса 127 та қисқа ва лўнда танбеҳлар берилган:\n• «Оз-оз ўрганиб доно бўлур, қатра-қатра йиғилиб дарё бўлур».\n• «Тилига ихтиёрсиз — элига эътиборсиз».\n• «Вафосизда ҳаё йўқ, ҳаёсизда вафо йўқ».\n• «Камтарлик — улуғлик зийнати, такаббурлик — разолат нишонаси».',
    },
    tags: [
      { uz_lat: 'Mahbub ul-qulub', uz_cyr: 'Маҳбуб ул-қулуб' },
      { uz_lat: 'Axloq', uz_cyr: 'Ахлоқ' },
    ],
  },
  {
    id: 'k-my1',
    title: {
      uz_lat: 'Maʼrifat yogʻdusi (Guliston va Boʻston hikmatlari)',
      uz_cyr: 'Маърифат ёғдуси (Гулистон ва Бўстон ҳикматлари)',
    },
    author: {
      uz_lat: 'Saʼdiy Sheroziy',
      uz_cyr: 'Саъдий Шерозий',
    },
    year: '2015 (Hilol-Nashr)',
    type: 'book',
    category: 'adabiyot',
    readTimeMinutes: 9,
    externalUrl: 'https://qr.natlib.uz/book/get/555?lang=uz',
    sourcePlatform: 'Natlib.uz',
    summary: {
      uz_lat:
        'Saʼdiy Sheroziyning «Guliston» va «Boʻston» asarlaridan saralangan rostgoʻylik, nutq odobi, kamtarlik va ilm haqidagi hikmatlari.',
      uz_cyr:
        'Саъдий Шерозийнинг «Гулистон» ва «Бўстон» асарларидан сараланган ростгўйлик, нутқ одоби, камтарлик ва илм ҳақидаги ҳикматлари.',
    },
    content: {
      uz_lat:
        '«Hayot muallimi» Saʼdiy Sheroziyning «Maʼrifat yogʻdusi» toʻplami (Ogahiy, Gʻafur Gʻulom, Chustiy, Ergash Ochilov tarjimalarida) yoshlarga hayotiy odob va maʼrifat saboqlarini beradi:\n\n• Haqgoʻylik: «Kimga boʻlsa haqgoʻylik odat, Olamdan u topgay saodat».\n• Nutq odobi: «Avval oʻylab, keyin soʻzla har nafas, Fikringni yaxshilab pishirib soʻzla».\n• Yolgʻonning zarari: «Yolgʻon qilich zarbiga oʻxshaydi: jarohati tuzalsa ham, izi qoladi».\n• Hayotiy meros: «Jismimizdan qolmas bir kun nom-nishon, Yodgor boʻlib qolar soʻzimiz faqat».',
      uz_cyr:
        '«Ҳаёт муаллими» Саъдий Шерозийнинг «Маърифат ёғдуси» тўплами (Огаҳий, Ғафур Ғулом, Чустий, Эргаш Очилов таржималарида) ёшларга ҳаётий одоб ва маърифат сабоқларини беради:\n\n• Ҳақгўйлик: «Кимга бўлса ҳақгўйлик одат, Оламдан у топгай саодат».\n• Нутқ одоби: «Аввал ўйлаб, кейин сўзла ҳар нафас, Фикрингни яхшилаб пишириб сўзла».\n• Ёлғоннинг зарари: «Ёлғон қилич зарбига ўхшайди: жароҳати тузалса ҳам, изи қолади».\n• Ҳаётий мерос: «Жисмимиздан қолмас бир кун ном-нишон, Ёдгор бўлиб қолар сўзимиз фақат».',
    },
    tags: [
      { uz_lat: 'Maʼrifat yogʻdusi', uz_cyr: 'Маърифат ёғдуси' },
      { uz_lat: 'Adabiyot', uz_cyr: 'Адабиёт' },
    ],
  },
  {
    id: 'k-as1',
    title: {
      uz_lat: 'Axloqshunoslik: Axloq falsafasi, mezonlar va jadidlar merosi',
      uz_cyr: 'Ахлоқшунослик: Ахлоқ фалсафаси, мезонлар ва жадидлар мероси',
    },
    author: {
      uz_lat: 'Abdulla Sher',
      uz_cyr: 'Абдулла Шер',
    },
    year: '2010 (Toshkent)',
    type: 'book',
    category: 'falsafa',
    readTimeMinutes: 12,
    externalUrl:
      'https://namdu.uz/media/Books/pdf/2024/07/07/NamDU-ARM-9429-Axloqshunoslik_.pdf',
    sourcePlatform: 'NamDU ARM',
    summary: {
      uz_lat:
        'Axloqshunoslik fani predmeti, Turkiston maʼrifatchilari (jadidlar) axloqiy qarashlari hamda ezgulik, burch, vijdon, or-nomus mezonlari.',
      uz_cyr:
        'Ахлоқшунослик фани предмети, Туркистон маърифатчилари (жадидлар) ахлоқий қарашлари ҳамда эзгулик, бурч, виждон, ор-номус мезонлари.',
    },
    content: {
      uz_lat:
        'Abdulla Sherning «Axloqshunoslik» darsligi (1 va 2-qismlar) axloqiy tafakkur tarixini va nazariy asoslarini tizimli yoritadi:\n\n1. Axloqiy tafakkur tarixi: Qadimgi Sharq, Yunon falsafasi, Markaziy Osiyo mutafakkirlari (Forobiy, Ibn Sino, Navoiy) hamda Turkiston jadidlarining axloqiy-maʼrifiy qarashlari.\n2. Axloqning asosiy mezoniy tushunchalari (kategoriyalari): Ezgulik va yovuzlik, adolat, burch, vijdon, or-nomus, baxt va hayot mazmuni.\n3. Ixtiyor erkinligi va masʼuliyat: Inson oʻz tanlovi uchun axloqiy javobgardir.',
      uz_cyr:
        'Абдулла Шернинг «Ахлоқшунослик» дарслиги (1 ва 2-қисмлар) ахлоқий тафаккур тарихини ва назарий асосларини тизимли ёритади:\n\n1. Ахлоқий тафаккур тарихи: Қадимги Шарқ, Юнон фалсафаси, Марказий Осиё мутафаккирлари (Форобий, Ибн Сино, Навоий) ҳамда Туркистон жадидларининг ахлоқий-маърифий қарашлари.\n2. Ахлоқнинг асосий мезоний тушунчалари (категориялари): Эзгулик ва ёвузлик, адолат, бурч, виждон, ор-номус, бахт ва ҳаёт мазмуни.\n3. Ихтиёр эркинлиги ва масъулият: Инсон ўз танлови учун ахлоқий жавобгардир.',
    },
    tags: [
      { uz_lat: 'Axloqshunoslik', uz_cyr: 'Ахлоқшунослик' },
      { uz_lat: 'Falsafa', uz_cyr: 'Фалсафа' },
    ],
  },
  {
    id: 'k-as2',
    title: {
      uz_lat: 'Axloqshunoslik: Oila, jamiyat va zamonaviy axloqiy tarbiya',
      uz_cyr: 'Ахлоқшунослик: Оила, жамият ва замонавий ахлоқий тарбия',
    },
    author: {
      uz_lat: 'Abdulla Sher',
      uz_cyr: 'Абдулла Шер',
    },
    year: '2010 (Toshkent)',
    type: 'book',
    category: 'pedagogika',
    readTimeMinutes: 10,
    externalUrl:
      'https://namdu.uz/media/Books/pdf/2024/07/07/NamDU-ARM-9429-Axloqshunoslik_.pdf',
    sourcePlatform: 'NamDU ARM',
    summary: {
      uz_lat:
        'Darslikning 3-qismi: oila, mahalla va fuqarolik jamiyatining axloqiy asoslari, shaxs axloqiy madaniyati va zamonaviy tarbiya vositalari.',
      uz_cyr:
        'Дарсликнинг 3-қисми: оила, маҳалла ва фуқаролик жамиятининг ахлоқий асослари, шахс ахлоқий маданияти ва замонавий тарбия воситалари.',
    },
    content: {
      uz_lat:
        '«Axloqshunoslik» darsligining uchinchi qismi bevosita amaliy tarbiya va jamiyat hayotiga bagʻishlangan:\n\n• Oila va mahalla: Axloqiy tarbiyaning ilk maktabi oila boʻlib, mahalla esa ijtimoiy nazorat va hamjihatlik muhitini yaratadi.\n• Shaxs axloqiy madaniyati: Muomala odobi, kasbiy etika (xususan pedagogik odob) va ekologik axloq.\n• Zamonaviy axloqiy tarbiya yoʻllari: Shaxsiy namuna, badiiy adabiyot, milliy qadriyatlar va tanqidiy tahlil orqali oʻquvchida ichki axloqiy immunitetni shakllantirish.',
      uz_cyr:
        '«Ахлоқшунослик» дарслигининг учинчи қисми бевосита амалий тарбия ва жамият ҳаётига бағишланган:\n\n• Оила ва маҳалла: Ахлоқий тарбиянинг илк мактаби оила бўлиб, маҳалла эса ижтимоий назорат ва ҳамжиҳатлик муҳитини яратади.\n• Шахс ахлоқий маданияти: Муомала одоби, касбий этика (хусусан педагогик одоб) ва экологик ахлоқ.\n• Замонавий ахлоқий тарбия йўллари: Шахсий намуна, бадиий адабиёт, миллий қадриятлар ва танқидий таҳлил орқали ўқувчида ички ахлоқий иммунитетни шакллантириш.',
    },
    tags: [
      { uz_lat: 'Axloqshunoslik', uz_cyr: 'Ахлоқшунослик' },
      { uz_lat: 'Pedagogika', uz_cyr: 'Педагогика' },
    ],
  },
];

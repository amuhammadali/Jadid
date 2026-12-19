import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS_BANK: QuizQuestion[] = [
  // ==================== EASY (10) ====================
  {
    id: 'qe-1',
    difficulty: 'easy',
    category: 'Pedagogika',
    question: {
      uz_lat: '«Tarbiya biz uchun yo hayot – yo mamot» hikmati qaysi jadid mutafakkiriga tegishli?',
      uz_cyr: '«Тарбия биз учун ё ҳаёт – ё мамот» ҳикмати қайси жадид мутафаккирига тегишли?',
    },
    options: [
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulla Avloniy ushbu mashhur fikrni «Turkiy guliston yoxud axloq» asarida yozgan.',
      uz_cyr: 'Абдулла Авлоний ушбу машҳур фикрни «Туркий гулистон ёхуд ахлоқ» асарида ёзган.',
    },
  },
  {
    id: 'qe-2',
    difficulty: 'easy',
    category: 'Adabiyot',
    question: {
      uz_lat: '«Oʻtkan kunlar» romanining muallifi kim?',
      uz_cyr: '«Ўткан кунлар» романининг муаллифи ким?',
    },
    options: [
      { uz_lat: 'Abdulhamid Choʻlpon', uz_cyr: 'Абдулҳамид Чўлпон' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
      { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Abdulla Qodiriy «Oʻtkan kunlar» romani bilan oʻzbek romanchiligiga asos solgan.',
      uz_cyr: 'Абдулла Қодирий «Ўткан кунлар» романи билан ўзбек романчилигига асос солган.',
    },
  },
  {
    id: 'qe-3',
    difficulty: 'easy',
    category: 'Teatr va Maʼrifat',
    question: {
      uz_lat: '«Padarkush» dramasini qaysi jadid yozgan?',
      uz_cyr: '«Падаркуш» драмасини қайси жадид ёзган?',
    },
    options: [
      { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      { uz_lat: 'Hamza Hakimzoda', uz_cyr: 'Ҳамза Ҳакимзода' },
      { uz_lat: 'Munavvarqori', uz_cyr: 'Мунавварқори' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Mahmudxoʻja Behbudiy 1911-yilda «Padarkush» dramasini yozib, oʻzbek teatriga asos solgan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий 1911 йилда «Падаркуш» драмасини ёзиб, ўзбек театрига асос солган.',
    },
  },
  {
    id: 'qe-4',
    difficulty: 'easy',
    category: 'Oila va Tarbiya',
    question: {
      uz_lat: 'Abdurauf Fitratning oila va bola tarbiyasiga bagʻishlangan asari qaysi?',
      uz_cyr: 'Абдурауф Фитратнинг оила ва бола тарбиясига бағишланган асари қайси?',
    },
    options: [
      { uz_lat: 'Birinchi muallim', uz_cyr: 'Биринчи муаллим' },
      { uz_lat: 'Kecha va kunduz', uz_cyr: 'Кеча ва кундуз' },
      { uz_lat: 'Oila', uz_cyr: 'Оила' },
      { uz_lat: 'Yengil adabiyot', uz_cyr: 'Енгил адабиёт' },
    ],
    correctIndex: 2,
    explanation: {
      uz_lat: 'Abdurauf Fitrat 1914-yilda «Oila» asarini yaratgan.',
      uz_cyr: 'Абдурауф Фитрат 1914 йилда «Оила» асарини яратган.',
    },
  },
  {
    id: 'qe-5',
    difficulty: 'easy',
    category: 'Adabiyot',
    question: {
      uz_lat: '«Adabiyot yashasa — millat yashar» shiori muallifi kim?',
      uz_cyr: '«Адабиёт яшаса — миллат яшар» шиори муаллифи ким?',
    },
    options: [
      { uz_lat: 'Abdulhamid Choʻlpon', uz_cyr: 'Абдулҳамид Чўлпон' },
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulhamid Choʻlpon adabiyotni millat ruhiyati va maʼrifatining tayanchi deb bilgan.',
      uz_cyr: 'Абдулҳамид Чўлпон адабиётни миллат руҳияти ва маърифатининг таянчи деб билган.',
    },
  },
  {
    id: 'qe-6',
    difficulty: 'easy',
    category: 'Tarix',
    question: {
      uz_lat: 'Mahmudxoʻja Behbudiy qaysi shaharda tugʻilgan?',
      uz_cyr: 'Маҳмудхўжа Беҳбудий қайси шаҳарда туғилган?',
    },
    options: [
      { uz_lat: 'Toshkent', uz_cyr: 'Тошкент' },
      { uz_lat: 'Samarqand', uz_cyr: 'Самарқанд' },
      { uz_lat: 'Qoʻqon', uz_cyr: 'Қўқон' },
      { uz_lat: 'Andijon', uz_cyr: 'Андижон' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Mahmudxoʻja Behbudiy 1875-yilda Samarqandda tugʻilgan.',
      uz_cyr: 'Маҳмудхўжа Беҳбудий 1875 йилда Самарқандда туғилган.',
    },
  },
  {
    id: 'qe-7',
    difficulty: 'easy',
    category: 'Darsliklar',
    question: {
      uz_lat: '«Birinchi muallim» va «Ikkinchi muallim» darsliklarini kim yozgan?',
      uz_cyr: '«Биринчи муаллим» ва «Иккинчи муаллим» дарсликларини ким ёзган?',
    },
    options: [
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulla Avloniy boshlangʻich taʼlim uchun «Birinchi muallim» va «Ikkinchi muallim» darsliklarini yaratgan.',
      uz_cyr: 'Абдулла Авлоний бошланғич таълим учун «Биринчи муаллим» ва «Иккинчи муаллим» дарсликларини яратган.',
    },
  },
  {
    id: 'qe-8',
    difficulty: 'easy',
    category: 'Til va Maʼrifat',
    question: {
      uz_lat: '«Ikki emas, toʻrt til lozim» maqolasi muallifi kim?',
      uz_cyr: '«Икки эмас, тўрт тил лозим» мақоласи муаллифи ким?',
    },
    options: [
      { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      { uz_lat: 'Hamza Hakimzoda', uz_cyr: 'Ҳамза Ҳакимзода' },
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Behbudiy 1913-yilda «Oyina» jurnalida koʻp tillilikning ahamiyatini yoritgan.',
      uz_cyr: 'Беҳбудий 1913 йилда «Ойина» журналида кўп тиллиликнинг аҳамиятини ёритган.',
    },
  },
  {
    id: 'qe-9',
    difficulty: 'easy',
    category: 'Pedagogika',
    question: {
      uz_lat: '«Usuli jadid» iborasining maʼnosi nima?',
      uz_cyr: '«Усули жадид» иборасининг маъноси нима?',
    },
    options: [
      { uz_lat: 'Eski usul', uz_cyr: 'Эски усул' },
      { uz_lat: 'Yangi usul', uz_cyr: 'Янги усул' },
      { uz_lat: 'Yodlash usuli', uz_cyr: 'Ёдлаш усули' },
      { uz_lat: 'Hisob ilmi', uz_cyr: 'Ҳисоб илми' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: '«Usuli jadid» arabchadan «yangi usul» (tovush metodi va dunyoviy fanlarga asoslangan taʼlim) degan maʼnoni anglatadi.',
      uz_cyr: '«Усули жадид» арабчадан «янги усул» (товуш методи ва дунёвий фанларга асосланган таълим) деган маънони англатади.',
    },
  },
  {
    id: 'qe-10',
    difficulty: 'easy',
    category: 'Adabiyot',
    question: {
      uz_lat: '«Quyosh bilan suhbat» sheʼriy toʻplamining muallifi kim?',
      uz_cyr: '«Қуёш билан суҳбат» шеърий тўпламининг муаллифи ким?',
    },
    options: [
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Munavvarqori', uz_cyr: 'Мунавварқори' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Usmon Nosir 1932-yilda «Quyosh bilan suhbat» ilk sheʼriy toʻplamini nashr ettirgan.',
      uz_cyr: 'Усмон Носир 1932 йилда «Қуёш билан суҳбат» илк шеърий тўпламини нашр эттирган.',
    },
  },

  // ==================== MEDIUM (10) ====================
  {
    id: 'qm-1',
    difficulty: 'medium',
    category: 'Metodika',
    question: {
      uz_lat: 'Toshkentda 1901-yilda ilk «usuli savtiya» maktabini ochgan va «Adibi avval» darsligini yozgan ustoz kim?',
      uz_cyr: 'Тошкентда 1901 йилда илк «усули савтия» мактабини очган ва «Адиби аввал» дарслигини ёзган устоз ким?',
    },
    options: [
      { uz_lat: 'Munavvarqori Abdurashidxonov', uz_cyr: 'Мунавварқори Абдурашидхонов' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Munavvarqori Abdurashidxonov Toshkentda ilk savtiya maktabini ochib, «Adibi avval» va «Adibi soniy» darsliklarini yaratgan.',
      uz_cyr: 'Мунавварқори Абдурашидхонов Тошкентда илк савтия мактабини очиб, «Адиби аввал» ва «Адиби соний» дарсликларини яратган.',
    },
  },
  {
    id: 'qm-2',
    difficulty: 'medium',
    category: 'Tilshunoslik',
    question: {
      uz_lat: 'Olti tilda lugʻat («Lugʻati sitta al-sina») tuzgan va Toʻraqoʻrgʻonda bosmaxona ochgan alloma kim?',
      uz_cyr: 'Олти тилда луғат («Луғати ситта ал-сина») тузган ва Тўрақўрғонда босмахона очган аллома ким?',
    },
    options: [
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Mahmudxoʻja Behbudiy', uz_cyr: 'Маҳмудхўжа Беҳбудий' },
      { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Isʼhoqxon Ibrat 1901-yilda «Lugʻati sitta al-sina»ni tuzgan va «Matbaai Isʼhoqiya»ni tashkil etgan.',
      uz_cyr: 'Исҳоқхон Ибрат 1901 йилда «Луғати ситта ал-сина»ни тузган ва «Матбааи Исҳоқия»ни ташкил этган.',
    },
  },
  {
    id: 'qm-3',
    difficulty: 'medium',
    category: 'Pedagogika',
    question: {
      uz_lat: 'Abdulla Avloniy «Turkiy guliston yoxud axloq» asarida tarbiyani necha asosiy qismga boʻladi?',
      uz_cyr: 'Абдулла Авлоний «Туркий гулистон ёхуд ахлоқ» асарида тарбияни неча асосий қисмга бўлади?',
    },
    options: [
      { uz_lat: '2 qismga (aqliy va jismoniy)', uz_cyr: '2 қисмга (ақлий ва жисмоний)' },
      { uz_lat: '3 qismga (badan, fikr va axloq tarbiyasi)', uz_cyr: '3 қисмга (бадан, фикр ва ахлоқ тарбияси)' },
      { uz_lat: '4 qismga', uz_cyr: '4 қисмга' },
      { uz_lat: '5 qismga', uz_cyr: '5 қисмга' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Avloniy tarbiyani badan tarbiyasi, fikr tarbiyasi va axloq tarbiyasidan iborat 3 qismga ajratgan.',
      uz_cyr: 'Авлоний тарбияни бадан тарбияси, фикр тарбияси ва ахлоқ тарбиясидан иборат 3 қисмга ажратган.',
    },
  },
  {
    id: 'qm-4',
    difficulty: 'medium',
    category: 'Darsliklar',
    question: {
      uz_lat: 'Buxoro jadid maktablari uchun «Tahzib us-sibyon» («Bolalar tarbiyasi») darsligini kim yozgan?',
      uz_cyr: 'Бухоро жадид мактаблари учун «Таҳзиб ус-сибён» («Болалар тарбияси») дарслигини ким ёзган?',
    },
    options: [
      { uz_lat: 'Abdurauf Fitrat', uz_cyr: 'Абдурауф Фитрат' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
      { uz_lat: 'Hamza Hakimzoda', uz_cyr: 'Ҳамза Ҳакимзода' },
      { uz_lat: 'Munavvarqori', uz_cyr: 'Мунавварқори' },
    ],
    correctIndex: 1,
    explanation: {
      uz_lat: 'Sadriddin Ayniy 1909-yilda «Tahzib us-sibyon» darsligini yaratgan.',
      uz_cyr: 'Садриддин Айний 1909 йилда «Таҳзиб ус-сибён» дарслигини яратган.',
    },
  },
  {
    id: 'qm-5',
    difficulty: 'medium',
    category: 'Matbuot',
    question: {
      uz_lat: 'Mahmudxoʻja Behbudiy 1913–1915-yillarda Samarqandda qaysi jurnalni nashr etgan?',
      uz_cyr: 'Маҳмудхўжа Беҳбудий 1913–1915 йилларда Самарқандда қайси журнални нашр этган?',
    },
    options: [
      { uz_lat: 'Oyina', uz_cyr: 'Ойина' },
      { uz_lat: 'Mushtum', uz_cyr: 'Муштум' },
      { uz_lat: 'Sadoi Fargʻona', uz_cyr: 'Садои Фарғона' },
      { uz_lat: 'Hurriyat', uz_cyr: 'Ҳуррият' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Behbudiy «Oyina» jurnalini oʻzbek va fors-tojik tillarida chop etgan.',
      uz_cyr: 'Беҳбудий «Ойина» журналини ўзбек ва форс-тожик тилларида чоп этган.',
    },
  },
  {
    id: 'qm-6',
    difficulty: 'medium',
    category: 'Darsliklar',
    question: {
      uz_lat: '«Yengil adabiyot» va «Qiroat kitobi» darsliklarini qaysi jadid pedagog yozgan?',
      uz_cyr: '«Енгил адабиёт» ва «Қироат китоби» дарсликларини қайси жадид педагог ёзган?',
    },
    options: [
      { uz_lat: 'Hamza Hakimzoda Niyoziy', uz_cyr: 'Ҳамза Ҳакимзода Ниёзий' },
      { uz_lat: 'Abdulla Avloniy', uz_cyr: 'Абдулла Авлоний' },
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
      { uz_lat: 'Abdulhamid Choʻlpon', uz_cyr: 'Абдулҳамид Чўлпон' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Hamza Hakimzoda Niyoziy 1914–1915-yillarda Qoʻqonda «Yengil adabiyot» va «Qiroat kitobi» darsliklarini nashr ettirgan.',
      uz_cyr: 'Ҳамза Ҳакимзода Ниёзий 1914–1915 йилларда Қўқонда «Енгил адабиёт» ва «Қироат китоби» дарсликларини нашр эттирган.',
    },
  },
  {
    id: 'qm-7',
    difficulty: 'medium',
    category: 'Tilshunoslik',
    question: {
      uz_lat: '1916-yilda «Imlo» asarini yaratib, oʻzbek tili imlo qoidalarini tizimlashtirgan Qoʻqonlik jadid kim?',
      uz_cyr: '1916 йилда «Имло» асарини яратиб, ўзбек тили имло қоидаларини тизимлаштирган Қўқонлик жадид ким?',
    },
    options: [
      { uz_lat: 'Ashurali Zohiriy', uz_cyr: 'Ашурали Зоҳирий' },
      { uz_lat: 'Isʼhoqxon Ibrat', uz_cyr: 'Исҳоқхон Ибрат' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Ashurali Zohiriy oʻzbek imlosi, lugʻatshunosligi va oʻqituvchilar tayyorlashga ulkan hissa qoʻshgan.',
      uz_cyr: 'Ашурали Зоҳирий ўзбек имлоси, луғатшунослиги ва ўқитувчилар тайёрлашга улкан ҳисса қўшган.',
    },
  },
  {
    id: 'qm-8',
    difficulty: 'medium',
    category: 'Adabiyot',
    question: {
      uz_lat: 'Abdulla Qodiriy «Mushtum» jurnalida asosan qaysi taxallus bilan hajviy maqolalar yozgan?',
      uz_cyr: 'Абдулла Қодирий «Муштум» журналида асосан қайси тахаллус билан ҳажвий мақолалар ёзган?',
    },
    options: [
      { uz_lat: 'Julqunboy', uz_cyr: 'Жулқунбой' },
      { uz_lat: 'Qalandar', uz_cyr: 'Қаландар' },
      { uz_lat: 'Nihon', uz_cyr: 'Ниҳон' },
      { uz_lat: 'Hijron', uz_cyr: 'Ҳижрон' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulla Qodiriy «Julqunboy» taxallusi bilan mashhur hajviy asarlar yaratgan.',
      uz_cyr: 'Абдулла Қодирий «Жулқунбой» тахаллуси билан машҳур ҳажвий асарлар яратган.',
    },
  },
  {
    id: 'qm-9',
    difficulty: 'medium',
    category: 'Pedagogika',
    question: {
      uz_lat: 'Abdurauf Fitratning «Munozara» asari qaysi shaharda nashr etilgan?',
      uz_cyr: 'Абдурауф Фитратнинг «Мунозара» асари қайси шаҳарда нашр этилган?',
    },
    options: [
      { uz_lat: 'Istanbul', uz_cyr: 'Истанбул' },
      { uz_lat: 'Toshkent', uz_cyr: 'Тошкент' },
      { uz_lat: 'Qozon', uz_cyr: 'Қозон' },
      { uz_lat: 'Boku', uz_cyr: 'Боку' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Fitrat 1909-yilda Istanbulda tahsil olayotgan davrida «Munozara» asarini nashr ettirgan.',
      uz_cyr: 'Фитрат 1909 йилда Истанбулда таҳсил олаётган даврида «Мунозара» асарини нашр эттирган.',
    },
  },
  {
    id: 'qm-10',
    difficulty: 'medium',
    category: 'Adabiyot',
    question: {
      uz_lat: '«Kecha va kunduz» romanining muallifi kim?',
      uz_cyr: '«Кеча ва кундуз» романининг муаллифи ким?',
    },
    options: [
      { uz_lat: 'Abdulhamid Choʻlpon', uz_cyr: 'Абдулҳамид Чўлпон' },
      { uz_lat: 'Abdulla Qodiriy', uz_cyr: 'Абдулла Қодирий' },
      { uz_lat: 'Sadriddin Ayniy', uz_cyr: 'Садриддин Айний' },
      { uz_lat: 'Usmon Nosir', uz_cyr: 'Усмон Носир' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulhamid Choʻlpon 1936-yilda «Kecha va kunduz» romanining birinchi kitobini chop ettirgan.',
      uz_cyr: 'Абдулҳамид Чўлпон 1936 йилда «Кеча ва кундуз» романининг биринчи китобини чоп эттирган.',
    },
  },

  // ==================== HARD (10) ====================
  {
    id: 'qh-1',
    difficulty: 'hard',
    category: 'Tarixiy manba',
    question: {
      uz_lat: 'Isʼhoqxon Ibratning turli yozuv tizimlari tarixiga bagʻishlangan ilmiy asari qaysi?',
      uz_cyr: 'Исҳоқхон Ибратнинг турли ёзув тизимлари тарихига бағишланган илмий асари қайси?',
    },
    options: [
      { uz_lat: 'Jomeʼ ul-xutut (1912)', uz_cyr: 'Жомеъ ул-хутут (1912)' },
      { uz_lat: 'Mezon uz-zamon', uz_cyr: 'Мезон уз-замон' },
      { uz_lat: 'Tarixi Fargʻona', uz_cyr: 'Тарихи Фарғона' },
      { uz_lat: 'Muntaxabi jugʻrofiya', uz_cyr: 'Мунтахаби жуғрофия' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: '«Jomeʼ ul-xutut» (Xatlar majmuasi) asarida Ibrat dunyo xalqlarining 40 dan ortiq yozuv tizimini tahlil qilgan.',
      uz_cyr: '«Жомеъ ул-хутут» (Хатлар мажмуаси) асарида Ибрат дунё халқларининг 40 дан ортиқ ёзув тизимини таҳлил қилган.',
    },
  },
  {
    id: 'qh-2',
    difficulty: 'hard',
    category: 'Pedagogik nazariya',
    question: {
      uz_lat: '«Turkiy guliston yoxud axloq»da Avloniy «Fatonat» tushunchasini qanday izohlaydi?',
      uz_cyr: '«Туркий гулистон ёхуд ахлоқ»да Авлоний «Фатонат» тушунчасини қандай изоҳлайди?',
    },
    options: [
      { uz_lat: 'Aqlning kamoloti va fahm-farosat', uz_cyr: 'Ақлнинг камолоти ва фаҳм-фаросат' },
      { uz_lat: 'Faqat jismoniy chidamlilik', uz_cyr: 'Фақат жисмоний чидамлилик' },
      { uz_lat: 'Mol-dunyo toʻplash mahorati', uz_cyr: 'Мол-дунё тўплаш маҳорати' },
      { uz_lat: 'Sukut saqlash odati', uz_cyr: 'Сукут сақлаш одати' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Avloniy fatonatni insonning yaxshini yomondan ajrata oladigan zukko aql va fahm-farosati sifatida taʼriflaydi.',
      uz_cyr: 'Авлоний фатонатни инсоннинг яхшини ёмондан ажрата оладиган зукко ақл ва фаҳм-фаросати сифатида таърифлайди.',
    },
  },
  {
    id: 'qh-3',
    difficulty: 'hard',
    category: 'Jadid matbuoti',
    question: {
      uz_lat: 'Abdulla Avloniy Toshkentda 1907-yilda tashkil etgan gazeta qanday nomlangan?',
      uz_cyr: 'Абдулла Авлоний Тошкентда 1907 йилда ташкил этган газета қандай номланган?',
    },
    options: [
      { uz_lat: 'Shuhrat', uz_cyr: 'Шуҳрат' },
      { uz_lat: 'Taraqqiy', uz_cyr: 'Тараққий' },
      { uz_lat: 'Xurshid', uz_cyr: 'Хуршид' },
      { uz_lat: 'Najot', uz_cyr: 'Нажот' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Abdulla Avloniy 1907-yilda «Shuhrat» gazetasini nashr etib, maʼrifat gʻoyalarini targʻib qilgan.',
      uz_cyr: 'Абдулла Авлоний 1907 йилда «Шуҳрат» газетасини нашр этиб, маърифат ғояларини тарғиб қилган.',
    },
  },
  {
    id: 'qh-4',
    difficulty: 'hard',
    category: 'Tarjima va Adabiyot',
    question: {
      uz_lat: 'Usmon Nosir A.S. Pushkinning qaysi dostonini yuksak mahorat bilan oʻzbek tiliga tarjima qilgan?',
      uz_cyr: 'Усмон Носир А.С. Пушкиннинг қайси достонини юксак маҳорат билан ўзбек тилига таржима қилган?',
    },
    options: [
      { uz_lat: 'Bogʻchasaroy fontani', uz_cyr: 'Боғчасарой фонтани' },
      { uz_lat: 'Yevgeniy Onegin', uz_cyr: 'Евгений Онегин' },
      { uz_lat: 'Ruslan va Lyudmila', uz_cyr: 'Руслан ва Людмила' },
      { uz_lat: 'Kavkaz asiri', uz_cyr: 'Кавказ асири' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Usmon Nosir 1937-yilda Pushkinning «Bogʻchasaroy fontani» dostonini tarjima qilgan.',
      uz_cyr: 'Усмон Носир 1937 йилда Пушкиннинг «Боғчасарой фонтани» достонини таржима қилган.',
    },
  },
  {
    id: 'qh-5',
    difficulty: 'hard',
    category: 'Pedagogik asar',
    question: {
      uz_lat: 'Abdurauf Fitratning axloq, aql va jamiyat taraqqiyoti masalalariga bagʻishlangan 1915-yilgi asari qaysi?',
      uz_cyr: 'Абдурауф Фитратнинг ахлоқ, ақл ва жамият тараққиёти масалаларига бағишланган 1915 йилги асари қайси?',
    },
    options: [
      { uz_lat: 'Rahbari najot', uz_cyr: 'Раҳбари нажот' },
      { uz_lat: 'Aruz haqida', uz_cyr: 'Аруз ҳақида' },
      { uz_lat: 'Abulfayzxon', uz_cyr: 'Абулфайзхон' },
      { uz_lat: 'Chin sevish', uz_cyr: 'Чин севиш' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: '«Rahbari najot» asarida Fitrat inson kamolotining aqliy, jismoniy va axloqiy asoslarini tizimli bayon etgan.',
      uz_cyr: '«Раҳбари нажот» асарида Фитрат инсон камолотининг ақлий, жисмоний ва ахлоқий асосларини тизимли баён этган.',
    },
  },
  {
    id: 'qh-6',
    difficulty: 'hard',
    category: 'Darsliklar',
    question: {
      uz_lat: 'Mahmudxoʻja Behbudiy yozgan «Kitobatul-atfol» asari nimaga bagʻishlangan?',
      uz_cyr: 'Маҳмудхўжа Беҳбудий ёзган «Китобатул-атфол» асари нимага бағишланган?',
    },
    options: [
      { uz_lat: 'Bolalar uchun xat va insho yozish qoidalariga', uz_cyr: 'Болалар учун хат ва иншо ёзиш қоидаларига' },
      { uz_lat: 'Tibbiyot va gigiyena asoslariga', uz_cyr: 'Тиббиёт ва гигиена асосларига' },
      { uz_lat: 'Astronomiya faniga', uz_cyr: 'Астрономия фанига' },
      { uz_lat: 'Musiqa nazariyasiga', uz_cyr: 'Мусиқа назариясига' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: '«Kitobatul-atfol» (Bolalar maktublari) oʻquvchilarda yozma nutq va ish yuritish madaniyatini shakllantirish uchun yozilgan.',
      uz_cyr: '«Китобатул-атфол» (Болалар мактублари) ўқувчиларда ёзма нутқ ва иш юритиш маданиятини шакллантириш учун ёзилган.',
    },
  },
  {
    id: 'qh-7',
    difficulty: 'hard',
    category: 'Tarix',
    question: {
      uz_lat: 'Munavvarqori Abdurashidxonov 1918-yilda Toshkentda qaysi oliy taʼlim muassasasining tashkil etilishida bosh-qosh boʻlgan?',
      uz_cyr: 'Мунавварқори Абдурашидхонов 1918 йилда Тошкентда қайси олий таълим муассасасининг ташкил этилишида бош-қош бўлган?',
    },
    options: [
      { uz_lat: 'Turkiston xalq dorilfununi (musulmon boʻlimi)', uz_cyr: 'Туркистон халқ дорилфунуни (мусулмон бўлими)' },
      { uz_lat: 'Buxoro madrasasi', uz_cyr: 'Бухоро мадрасаси' },
      { uz_lat: 'Samarqand rasadxonasi', uz_cyr: 'Самарқанд расадхонаси' },
      { uz_lat: 'Qoʻqon teatri', uz_cyr: 'Қўқон театри' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Munavvarqori Turkiston xalq dorilfununining milliy boʻlimi va oʻqituvchilar tayyorlash kurslarini tashkil etgan.',
      uz_cyr: 'Мунавварқори Туркистон халқ дорилфунунининг миллий бўлими ва ўқитувчилар тайёрлаш курсларини ташкил этган.',
    },
  },
  {
    id: 'qh-8',
    difficulty: 'hard',
    category: 'Adabiyotshunoslik',
    question: {
      uz_lat: 'Sadriddin Ayniyning 1914-yilda yozilgan, qizlar taʼlimi va taqdiri masalasini koʻtargan asari qaysi?',
      uz_cyr: 'Садриддин Айнийнинг 1914 йилда ёзилган, қизлар таълими ва тақдири масаласини кўтарган асари қайси?',
    },
    options: [
      { uz_lat: 'Qizbola yoxud Xolida', uz_cyr: 'Қизбола ёхуд Холида' },
      { uz_lat: 'Odina', uz_cyr: 'Одина' },
      { uz_lat: 'Qullar', uz_cyr: 'Қуллар' },
      { uz_lat: 'Sudxoʻrning oʻlimi', uz_cyr: 'Судхўрнинг ўлими' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: '«Qizbola yoxud Xolida» asari qiz bolalarning ilm olishi va jamiyatdagi oʻrniga bagʻishlangan.',
      uz_cyr: '«Қизбола ёхуд Холида» асари қиз болаларнинг илм олиши ва жамиятдаги ўрнига бағишланган.',
    },
  },
  {
    id: 'qh-9',
    difficulty: 'hard',
    category: 'Tarjima',
    question: {
      uz_lat: 'Abdulhamid Choʻlpon V. Shekspirning qaysi mashhur tragediyasini oʻzbek tiliga tarjima qilgan?',
      uz_cyr: 'Абдулҳамид Чўлпон В. Шекспирнинг қайси машҳур трагедиясини ўзбек тилига таржима қилган?',
    },
    options: [
      { uz_lat: 'Hamlet', uz_cyr: 'Ҳамлет' },
      { uz_lat: 'Otello', uz_cyr: 'Отелло' },
      { uz_lat: 'Qirol Lir', uz_cyr: 'Қирол Лир' },
      { uz_lat: 'Makbet', uz_cyr: 'Макбет' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Choʻlpon «Hamlet» tragediyasini oʻzbek tiliga yuksak badiiy saviyada tarjima qilgan.',
      uz_cyr: 'Чўлпон «Ҳамлет» трагедиясини ўзбек тилига юксак бадиий савияда таржима қилган.',
    },
  },
  {
    id: 'qh-10',
    difficulty: 'hard',
    category: 'Pedagogik meros',
    question: {
      uz_lat: 'Hamza Hakimzoda Niyoziyning 1916-yilda chop etilgan, yoshlarni maʼrifatga chorlovchi qoʻshiqlar toʻplami qaysi?',
      uz_cyr: 'Ҳамза Ҳакимзода Ниёзийнинг 1916 йилда чоп этилган, ёшларни маърифатга чорловчи қўшиқлар тўплами қайси?',
    },
    options: [
      { uz_lat: 'Milliy ashulalar uchun milliy sheʼrlar', uz_cyr: 'Миллий ашулалар учун миллий шеърлар' },
      { uz_lat: 'Turkiy guliston', uz_cyr: 'Туркий гулистон' },
      { uz_lat: 'Uygʻonish', uz_cyr: 'Уйғониш' },
      { uz_lat: 'Buloqlar', uz_cyr: 'Булоқлар' },
    ],
    correctIndex: 0,
    explanation: {
      uz_lat: 'Hamza «Milliy ashulalar» toʻplami orqali musiqa va sheʼriyat vositasida xalqni ilm-maʼrifatga daʼvat etgan.',
      uz_cyr: 'Ҳамза «Миллий ашулалар» тўплами орқали мусиқа ва шеърият воситасида халқни илм-маърифатга даъват этган.',
    },
  },
];

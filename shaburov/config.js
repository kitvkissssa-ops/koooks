/**
 * ЕДИНЫЙ ФАЙЛ НАСТРОЕК СТУДИИ — ДОМ МЕБЕЛИ ШАБУРОВ (Новороссийск)
 */
window.STUDIO_CONFIG = {
  // 1. Основные данные компании
  companyName: 'Дом Мебели Шабуров',
  tagline: 'Собственное производство в Новороссийске',
  city: 'Новороссийск',
  address: 'г. Новороссийск, ул. Мира, 17А',
  workHours: 'Ежедневно 09:00 – 21:00',
  phone: '+7 (918) 668-80-35', // Салон/менеджер: +7 (989) 248-14-06 | Почта: dm.shaburov@mail.ru
  experience: 'Более 10 лет на рынке',
  warranty: 'Гарантия 1 год по договору',

  // 2. SEO-настройки (автоматически подставляются в <title> и <meta name="description">)
  seo: {
    title: 'Дом Мебели Шабуров — Кухни и корпусная мебель на заказ в Новороссийске',
    description: 'Дом Мебели Шабуров в Новороссийске: собственное производство корпусной мебели и кухонь на заказ, более 10 лет на рынке. Индивидуальные проекты, онлайн-калькулятор, бесплатный 3D-замер и гарантия 1 год по договору.'
  },

  // 3. Социальные сети и мессенджеры (ВКонтакте, Telegram, Max)
  socials: {
    vk: 'https://vk.ru/dom.mebeli.shaburov_novoros',
    telegram: 'https://t.me/+79186688035',
    max: 'tel:+79186688035' // Если появится прямая ссылка на профиль Max, замените здесь на https://max.ru/...
  },

  // 4. Каналы реальной отправки заявок (независимые, включаются при заполнении ключей)
  leads: {
    // Отправка на почту через Web3Forms (https://web3forms.com/ -> dm.shaburov@mail.ru)
    web3formsKey: '',

    // Отправка в Telegram через Bot API (@BotFather + ID чата)
    telegramBotToken: '',
    telegramChatId: ''
  },

  // 5. Главный проект на первом экране (Hero)
  heroProject: {
    title: 'Кашемир и Витрина',
    img: 'shaburov-photos/AMk4v0CyM-oc-JvA7vIckiSCalmy3vNPqo6nStm26R3XbhAWkSzlbML6bQnLI_l7SRgGgt2astK4tKTLGiFvvPtUfZb8kA.jpg',
    priceFrom: 265000,
    term: '24 дня'
  },

  // 6. Базовые цены для онлайн-калькулятора (₽)
  calculator: {
    facadeRates: {
      'Пластик Soft-Touch / AGT': 45000,
      'Эмаль матовая без ручек': 55000,
      'Фрезерованный МДФ в эмали': 59000,
      'Шпон ореха + эмаль': 68000
    },
    countertopPerMeter: 6000,
    countertopExtras: {
      'Постформинг': 0,
      'HPL': 25000,
      'Акриловый камень': 44000,
      'Кварцевый агломерат': 72000
    },
    hardwarePrices: {
      'Boyard': 0,
      'Hettich': 18000,
      'Blum': 38000
    },
    optionsPrices: {
      light: 10000,
      appliances: 15000,
      closers: 0,
      install: 15000
    },
    islandMultiplier: 0.85,
    rangeMinFactor: 0.94,
    rangeMaxFactor: 1.07,
    installmentMonths: 12
  },

  // 7. Реализованные кухни из папки shaburov-photos/
  projects: [
    {
      id: 1,
      title: 'Кашемир и Витрина',
      style: 'Минимализм',
      layout: 'Угловая',
      walls: { a: 2.8, b: 1.8, c: 1.4, island: false, islandLen: 1.6 },
      dimensions: '2.8 × 1.8 м',
      facade: 'Эмаль матовая без ручек',
      countertop: 'Кварцевый агломерат',
      hardware: 'Blum',
      term: '24 дня',
      priceMin: 265000,
      priceMax: 350000,
      img: 'shaburov-photos/AMk4v0CyM-oc-JvA7vIckiSCalmy3vNPqo6nStm26R3XbhAWkSzlbML6bQnLI_l7SRgGgt2astK4tKTLGiFvvPtUfZb8kA.jpg',
      desc: 'Элегантная угловая кухня в тёплом оттенке кашемир: матовые фасады без ручек с чёрным профилем Gola, мраморный фартук, высокие пеналы в потолок и стеклянная витрина с подсветкой.'
    },
    {
      id: 2,
      title: 'Графит Контраст',
      style: 'Лофт',
      layout: 'Угловая',
      walls: { a: 2.6, b: 1.8, c: 1.2, island: false, islandLen: 1.6 },
      dimensions: '2.6 × 1.8 м',
      facade: 'Пластик Soft-Touch / AGT',
      countertop: 'Акриловый камень',
      hardware: 'Hettich',
      term: '22 дня',
      priceMin: 235000,
      priceMax: 315000,
      img: 'shaburov-photos/EremFY_UNctKmQRB2y9KTGwkdaV1F5XSSCsG-5Lhoh8VW3THi3KDjiP4K5lx1dSRuVOXE7zsn5lKJyyRCROqdi8L.jpg',
      desc: 'Выразительный контраст матового графита и светлых фасадов, тёмный мраморный фартук с тёплой LED-подсветкой, пенал со встроенной техникой и антресоли в потолок.'
    },
    {
      id: 3,
      title: 'Орех Премиум',
      style: 'Минимализм',
      layout: 'Угловая',
      walls: { a: 3.2, b: 2.0, c: 1.4, island: false, islandLen: 1.8 },
      dimensions: '3.2 × 2.0 м',
      facade: 'Шпон ореха + эмаль',
      countertop: 'Кварцевый агломерат',
      hardware: 'Blum',
      term: '26 дней',
      priceMin: 340000,
      priceMax: 460000,
      img: 'shaburov-photos/eZOrO_hTkff4atItzG3MMFS3PR7h_G6rGWGm49U0pGp8Tpqloi-DOJec9co_O3Ye2LYCKnIPVPRcNAGkylC2CIr54lS9ZA.jpg',
      desc: 'Дизайнерская кухня-гостиная в текстуре натурального ореха: высокие пеналы со встроенной техникой, узкая витрина с подсветкой, цилиндрическая вытяжка, парящий цоколь и ТВ-консоль в едином стиле.'
    },
    {
      id: 4,
      title: 'Белый Монолит',
      style: 'Сканди',
      layout: 'Угловая',
      walls: { a: 3.4, b: 1.5, c: 1.2, island: false, islandLen: 1.6 },
      dimensions: '3.4 × 1.5 м',
      facade: 'Эмаль матовая без ручек',
      countertop: 'HPL',
      hardware: 'Hettich',
      term: '21 день',
      priceMin: 215000,
      priceMax: 290000,
      img: 'shaburov-photos/wrCZrM0O2RTiSqAO0YEgP7a9X-1rPfx_Nh3nnFiYc8ph1jAr3AsLi_aHIe0dbHHoTrk8Y15Ho6PRBPaeK-xxrnUi.jpg',
      desc: 'Лёгкая светлая угловая кухня с графичным чёрным профилем Gola, износостойкой столешницей под светлый мрамор, мягкой подсветкой рабочей зоны и вместительной системой выдвижных ящиков.'
    }
  ]
};

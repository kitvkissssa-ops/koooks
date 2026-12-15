/**
 * ЕДИНЫЙ ФАЙЛ НАСТРОЕК СТУДИИ (config.js)
 * Чтобы адаптировать сайт под нового клиента, достаточно изменить данные в этом файле.
 */
window.STUDIO_CONFIG = {
  // 1. Основные данные компании
  companyName: 'Студия Кухонь',
  tagline: 'Собственное производство и монтаж под ключ',
  city: '', // Например: 'Казань' или 'Москва' (если пусто — нейтральные формулировки без города)
  workHours: 'Ежедневно 09:00 – 21:00',
  phone: '+7 (999) 123-45-67',
  rating: '4.9',
  projectsCount: '140+',

  // 2. SEO-настройки (автоматически подставляются в <title> и <meta name="description">)
  seo: {
    title: 'Студия Кухонь — Кухни на заказ напрямую с фабрики',
    description: 'Кухни на заказ напрямую с фабрики с точным расчётом цены за 60 секунд. Онлайн-калькулятор, бесплатный 3D-замер, рассрочка 0% и гарантия 5 лет.'
  },

  // 3. Социальные сети и мессенджеры
  // Укажите полные ссылки (https://...). Если заполнена хотя бы одна ссылка — на сайте
  // отобразятся только активные каналы. Если все пустые — работают демо-кнопки.
  socials: {
    vk: '',       // Например: 'https://vk.com/your_studio'
    max: '',      // Например: 'https://max.ru/u/your_studio'
    telegram: ''  // Например: 'https://t.me/your_studio' или 'https://t.me/+79991234567'
  },

  // 4. Каналы реальной отправки заявок (независимые, включаются при заполнении ключей)
  leads: {
    // Канал 1: отправка на почту через бесплатный сервис Web3Forms (https://web3forms.com/)
    web3formsKey: '',

    // Канал 2: отправка в Telegram через Bot API (@BotFather + ID чата)
    telegramBotToken: '',
    telegramChatId: ''
  },

  // 5. Главный проект на первом экране (Hero)
  heroProject: {
    title: 'Нордик Остров',
    img: 'images/minimal.png',
    priceFrom: 280000,
    term: '21 день'
  },

  // 6. Базовые цены для онлайн-калькулятора (₽)
  calculator: {
    // Ставка за 1 погонный метр кухни по материалу фасадов
    facadeRates: {
      'Пластик Soft-Touch / AGT': 42000,
      'Эмаль матовая без ручек': 52000,
      'Фрезерованный МДФ в эмали': 56000,
      'Шпон ореха + эмаль': 64000
    },
    // Базовая цена столешницы за 1 пог. м и доплата за материал
    countertopPerMeter: 5500,
    countertopExtras: {
      'Постформинг': 0,
      'HPL': 24000,
      'Акриловый камень': 42000,
      'Кварцевый агломерат': 68000
    },
    // Доплата за фурнитуру
    hardwarePrices: {
      'Boyard': 0,
      'Hettich': 18000,
      'Blum': 38000
    },
    // Доплата за дополнительные опции
    optionsPrices: {
      light: 10000,
      appliances: 15000,
      closers: 0,
      install: 14000
    },
    // Коэффициент длины острова, вилка стоимости и срок рассрочки 0%
    islandMultiplier: 0.85,
    rangeMinFactor: 0.94,
    rangeMaxFactor: 1.07,
    installmentMonths: 12
  },

  // 7. Готовые кухни (используются в «Популярных проектах», «Каталоге» и предзаполнении калькулятора)
  projects: [
    {
      id: 1,
      title: 'Нордик Остров',
      style: 'Минимализм',
      layout: 'С островом',
      walls: { a: 3.4, b: 1.6, c: 1.4, island: true, islandLen: 1.8 },
      dimensions: '3.4 м + остров 1.8 м',
      facade: 'Эмаль матовая без ручек',
      countertop: 'HPL',
      hardware: 'Blum',
      term: '21 день',
      priceMin: 280000,
      priceMax: 390000,
      img: 'images/minimal.png',
      desc: 'Просторный минимализм с островом: белая матовая эмаль без ручек, тёплые акценты под дуб и скрытый профиль Gola.'
    },
    {
      id: 2,
      title: 'Кашемир Софт',
      style: 'Минимализм',
      layout: 'Угловая',
      walls: { a: 2.4, b: 1.5, c: 1.2, island: false, islandLen: 1.6 },
      dimensions: '2.4 × 1.5 м',
      facade: 'Пластик Soft-Touch / AGT',
      countertop: 'Постформинг',
      hardware: 'Hettich',
      term: '21 день',
      priceMin: 165000,
      priceMax: 240000,
      img: 'images/corner.png',
      desc: 'Хит для современных квартир: угловая кухня в бархатистом пластике Soft-Touch оттенка кашемир с LED-подсветкой.'
    },
    {
      id: 3,
      title: 'Графит и Мрамор',
      style: 'Минимализм',
      layout: 'С островом',
      walls: { a: 3.8, b: 1.8, c: 1.4, island: true, islandLen: 2.2 },
      dimensions: '3.8 м + остров 2.2 м',
      facade: 'Шпон ореха + эмаль',
      countertop: 'Кварцевый агломерат',
      hardware: 'Blum',
      term: '26 дней',
      priceMin: 420000,
      priceMax: 580000,
      img: 'images/premium.png',
      desc: 'Премиальный проект: высокие пеналы в потолок, натуральный шпон ореха, монолитный остров и австрийская фурнитура Blum.'
    },
    {
      id: 4,
      title: 'Шалфей Классик',
      style: 'Неоклассика',
      layout: 'С островом',
      walls: { a: 3.2, b: 1.8, c: 1.4, island: true, islandLen: 1.8 },
      dimensions: '3.2 м + остров 1.8 м',
      facade: 'Фрезерованный МДФ в эмали',
      countertop: 'Акриловый камень',
      hardware: 'Hettich',
      term: '24 дня',
      priceMin: 310000,
      priceMax: 450000,
      img: 'images/neoclassic.jpg',
      desc: 'Элегантная неоклассика с филёнчатыми фасадами благородного шалфейного оттенка и каменной столешницей.'
    },
    {
      id: 5,
      title: 'Индустриальный Лофт',
      style: 'Лофт',
      layout: 'Прямая',
      walls: { a: 3.8, b: 1.6, c: 1.4, island: false, islandLen: 1.8 },
      dimensions: '3.8 м',
      facade: 'Шпон ореха + эмаль',
      countertop: 'HPL',
      hardware: 'Hettich',
      term: '23 дня',
      priceMin: 240000,
      priceMax: 340000,
      img: 'images/loft.png',
      desc: 'Выразительный лофт: матовый графит, тёплый орех, открытые полки и износостойкая столешница HPL.'
    },
    {
      id: 6,
      title: 'Светлый Сканди',
      style: 'Сканди',
      layout: 'П-образная',
      walls: { a: 2.2, b: 1.6, c: 1.4, island: false, islandLen: 1.6 },
      dimensions: '1.6 × 2.2 × 1.4 м',
      facade: 'Пластик Soft-Touch / AGT',
      countertop: 'Постформинг',
      hardware: 'Boyard',
      term: '21 день',
      priceMin: 195000,
      priceMax: 275000,
      img: 'images/scandi.png',
      desc: 'Уютная П-образная кухня в скандинавском стиле: светлые фасады, тёплая дубовая столешница и максимум хранения.'
    }
  ]
};

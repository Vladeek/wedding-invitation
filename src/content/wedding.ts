/**
 * Конфигурация контента для свадебного лендинга
 * Configuration for wedding invitation landing page
 * 
 * ВАЖНО: Все поля, помеченные как PLACEHOLDER, должны быть заполнены реальными данными
 * IMPORTANT: All fields marked as PLACEHOLDER must be filled with real data
 */

export const weddingConfig = {
  /**
   * Данные пары / Couple data
   */
  couple: {
    bride: {
      firstName: "Даша",
      fullName: "Дарья Пацкевич",
    },
    groom: {
      firstName: "Влад",
      fullName: "Владислав Беринчик",
    },
    displayNames: "Влад & Даша", // Используется в заголовке / Used in header
    monogram: "В&Д", // Используется в футере / Used in footer
  },

  /**
   * Дата и время / Date and time
   * KNOWN: 28 августа 2027, Суббота
   * UNKNOWN: Точное время начала церемонии
   */
  date: {
    day: 28,
    month: 8, // август
    year: 2027,
    ceremonyStartTime: null, // Время еще не определено
    ceremonyStartTimePlaceholder: true,
    displayDate: "28 августа 2027",
    displayDateShort: "28.08.2027",
    weekday: "Суббота",
    full: "Суббота, 28 августа 2027",
    timezone: "Europe/Minsk", // Для countdown
  },

  /**
   * Место проведения / Venue
   * KNOWN: Усадьба «Малиновка», Беларусь
   * UNKNOWN: Точный адрес, координаты
   */
  venue: {
    name: "Усадьба «Малиновка»",
    type: "Банкет и празднование",
    country: "Беларусь",
    address: null, // Уточняется
    addressPlaceholder: true,
    coordinates: null as { lat: number; lng: number } | null, // Уточняются
    coordinatesPlaceholder: true,
  },

  /**
   * Регистрация / Ceremony
   * KNOWN: Выездная регистрация (off-site)
   * UNKNOWN: Точное место
   */
  ceremony: {
    type: "Выездная регистрация",
    location: null, // Место уточняется
    locationPlaceholder: true,
  },

  /**
   * Программа дня / Schedule
   * UNKNOWN: Вся программа уточняется
   */
  schedule: [
    {
      time: null, // Уточняется
      title: "Выездная регистрация",
      description: "Время уточняется",
      placeholder: true,
    },
    {
      time: null, // Уточняется
      title: "Фотосессия",
      description: "Время уточняется",
      placeholder: true,
    },
    {
      time: null, // Уточняется
      title: "Банкет",
      description: "Усадьба «Малиновка»",
      placeholder: true,
    },
  ],

  /**
   * Дресс-код / Dress code
   * UNKNOWN: Уточняется
   */
  dressCode: {
    title: "Дресс-код",
    description: "Описание дресс-кода и рекомендуемой цветовой палитры для гостей уточняется",
    descriptionPlaceholder: true,
    colors: [], // Уточняются
    colorsPlaceholder: true,
  },

  /**
   * История пары / Our story
   * PLACEHOLDER: Текст истории
   */
  story: {
    title: "Наша история",
    // DRAFT PLACEHOLDER: Текст истории (требует редактирования)
    paragraphs: [
      "История о том, как мы познакомились, будет здесь. Это волшебный момент, который изменил наши жизни и привел нас к этому особенному дню.",
      "Наш путь был наполнен радостью, смехом и незабываемыми моментами. Каждый день вместе — это новое приключение.",
      "И теперь мы готовы начать новую главу нашей истории, и мы хотим разделить это счастье с вами — самыми близкими и дорогими нам людьми.",
    ],
    paragraphsPlaceholder: true, // Удалить, когда текст будет отредактирован
  },

  /**
   * Текст приглашения на главной / Hero invitation text
   * DRAFT PLACEHOLDER: Черновик, требует редактирования
   */
  invitation: {
    // DRAFT PLACEHOLDER: короткий текст приглашения (требует редактирования)
    text: "С любовью и благодарностью приглашаем вас разделить с нами радость нашего свадебного дня.",
    textPlaceholder: true, // Удалить после редактирования
  },

  /**
   * Текст в карточке приглашения (Details page) / Intro card text
   * DRAFT PLACEHOLDER
   */
  detailsIntro: {
    // DRAFT PLACEHOLDER: текст в карточке приглашения (требует редактирования)
    text: "Мы будем рады видеть вас на нашей свадьбе. Пожалуйста, подтвердите ваше присутствие, используя форму ниже.",
    textPlaceholder: true,
  },

  /**
   * Информация о трансфере и размещении / Travel & stay
   * UNKNOWN: Уточняется
   */
  travel: {
    title: "Как добраться и размещение",
    cards: [
      {
        title: "Как добраться",
        content: "Подробные инструкции, как добраться до усадьбы «Малиновка», скоро добавим. Информация о трансфере для гостей уточняется.",
        contentPlaceholder: true,
      },
      {
        title: "Где остановиться",
        content: "Рекомендации по отелям и гостиницам поблизости скоро добавим. Информация о возможности ночевки на территории усадьбы уточняется.",
        contentPlaceholder: true,
      },
    ],
  },

  /**
   * Список подарков / Registry (optional, can be hidden)
   */
  registry: {
    enabled: true, // Показывать секцию
    title: "Список желаний",
    description: "Ваше присутствие — самый ценный подарок. Если вы хотите сделать вклад, мы будем благодарны.",
    buttonText: "Перейти к списку",
    buttonUrl: null, // Уточняется
    buttonUrlPlaceholder: true,
  },

  /**
   * RSVP форма / RSVP form configuration
   */
  rsvp: {
    title: "Подтверждение присутствия",
    // PLACEHOLDER: URL endpoint для отправки формы (например, Google Apps Script Web App)
    // Если не указан, форма покажет дружественное сообщение
    submitEndpoint: process.env.NEXT_PUBLIC_RSVP_ENDPOINT || "",
    submitEndpointPlaceholder: !process.env.NEXT_PUBLIC_RSVP_ENDPOINT,
    successMessage: "Спасибо! Мы получили ваш ответ.",
    errorMessage: "Произошла ошибка. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую.",
    notConfiguredMessage: "Форма еще не настроена. Пожалуйста, свяжитесь с нами напрямую для подтверждения присутствия.",
  },

  /**
   * Контакты / Contacts
   * UNKNOWN: Уточняется
   */
  contacts: {
    email: null, // Уточняется
    phone: null, // Уточняется
    contactsPlaceholder: true,
  },

  /**
   * SEO и метаданные / SEO metadata
   */
  meta: {
    title: "Свадьба Влада и Даши — 28 августа 2027",
    description: "Мы приглашаем вас разделить с нами радость нашего свадебного дня 28 августа 2027 года в усадьбе «Малиновка», Беларусь.",
    // PLACEHOLDER: Добавьте OG изображение
    ogImagePath: "/placeholder-photos/social-share-image.png", // Заменить на реальное фото пары
    ogImagePlaceholder: true,
  },
};

/**
 * Helper для генерации URL карты
 * Map URL helper
 */
export const getMapUrl = (): string | null => {
  if (weddingConfig.venue.coordinatesPlaceholder || !weddingConfig.venue.coordinates) {
    return null; // Координаты не указаны
  }
  
  const { coordinates } = weddingConfig.venue;
  // Google Maps Embed API (using coordinates directly)
  return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${coordinates.lat},${coordinates.lng}&zoom=14`;
};

/**
 * Helper для countdown
 * Target datetime for countdown - uses noon (12:00) as placeholder time
 */
export const getWeddingDateTime = (): Date => {
  const { date } = weddingConfig;
  // Используем полдень (12:00) когда точное время не указано
  const hours = 12;
  const minutes = 0;
  
  return new Date(date.year, date.month - 1, date.day, hours, minutes, 0);
};

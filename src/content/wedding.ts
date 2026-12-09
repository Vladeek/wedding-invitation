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
   * ИЗВЕСТНО: 28 августа 2027
   * PLACEHOLDER: Точное время начала церемонии еще не определено
   */
  date: {
    day: 28,
    month: 8, // август
    year: 2027,
    // PLACEHOLDER: Укажите точное время начала церемонии
    ceremonyStartTime: "15:00", // Формат: "HH:MM" (пример: "15:00")
    ceremonyStartTimePlaceholder: true, // Удалить эту строку, когда время будет определено
    displayDate: "28 августа 2027",
    displayDateShort: "28.08.2027",
    weekday: "Суббота",
    timezone: "Europe/Minsk", // Для countdown
  },

  /**
   * Место проведения / Venue
   * ИЗВЕСТНО: Усадьба «Малиновка», Беларусь. Регистрация выездная.
   */
  venue: {
    name: "Усадьба «Малиновка»",
    type: "Банкет и празднование", // Banquet venue
    country: "Беларусь",
    // PLACEHOLDER: Укажите полный адрес площадки
    address: "PLACEHOLDER: Полный адрес усадьбы «Малиновка»",
    addressPlaceholder: true, // Удалить, когда адрес будет заполнен
    // PLACEHOLDER: Укажите координаты для карты (широта, долгота)
    coordinates: {
      lat: 53.9, // PLACEHOLDER: широта (пример: 53.9045)
      lng: 27.5, // PLACEHOLDER: долгота (пример: 27.5615)
    },
    coordinatesPlaceholder: true, // Удалить, когда координаты будут заполнены
  },

  /**
   * Регистрация / Ceremony
   */
  ceremony: {
    type: "Выездная регистрация",
    // PLACEHOLDER: Укажите место проведения регистрации
    location: "PLACEHOLDER: Место проведения выездной регистрации",
    locationPlaceholder: true, // Удалить, когда место будет заполнено
  },

  /**
   * Программа дня / Schedule
   * PLACEHOLDER: Все временные метки и детали программы
   */
  schedule: [
    {
      time: "PLACEHOLDER: 15:00", // Пример: "15:00"
      title: "Начало церемонии",
      description: "Выездная регистрация",
      placeholder: true,
    },
    {
      time: "PLACEHOLDER: 16:00", // Пример: "16:00"
      title: "Фотосессия",
      description: "PLACEHOLDER: Место проведения фотосессии",
      placeholder: true,
    },
    {
      time: "PLACEHOLDER: 18:00", // Пример: "18:00"
      title: "Начало банкета",
      description: "Усадьба «Малиновка»",
      placeholder: true,
    },
    {
      time: "PLACEHOLDER: 00:00", // Пример: "00:00"
      title: "Завершение вечера",
      description: "",
      placeholder: true,
    },
  ],

  /**
   * Дресс-код / Dress code
   * PLACEHOLDER: Опишите дресс-код и цветовую палитру
   */
  dressCode: {
    title: "Дресс-код",
    // PLACEHOLDER: Добавьте описание дресс-кода
    description: "PLACEHOLDER: Описание дресс-кода и рекомендуемой цветовой палитры для гостей",
    descriptionPlaceholder: true,
    // PLACEHOLDER: Укажите рекомендуемые цвета (если есть)
    colors: ["PLACEHOLDER: #7D7662", "PLACEHOLDER: #E1DBCB"], // Примеры из палитры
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
   * PLACEHOLDER: Вся информация о логистике
   */
  travel: {
    title: "Как добраться и размещение",
    cards: [
      {
        title: "Как добраться",
        // PLACEHOLDER: Инструкции по проезду
        content: "PLACEHOLDER: Подробные инструкции, как добраться до усадьбы «Малиновка». Информация о трансфере для гостей.",
        contentPlaceholder: true,
      },
      {
        title: "Где остановиться",
        // PLACEHOLDER: Рекомендации по размещению
        content: "PLACEHOLDER: Рекомендации по отелям и гостиницам поблизости. Информация о возможности ночевки на территории усадьбы (если доступна).",
        contentPlaceholder: true,
      },
    ],
  },

  /**
   * Список подарков / Registry (optional, can be hidden)
   */
  registry: {
    enabled: false, // Показывать или скрыть секцию
    title: "Список желаний",
    description: "Ваше присутствие — самый ценный подарок. Если вы хотите сделать вклад, мы будем благодарны.",
    buttonText: "Перейти к списку",
    buttonUrl: "PLACEHOLDER: URL списка подарков",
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
   * PLACEHOLDER: Контактная информация для вопросов
   */
  contacts: {
    // PLACEHOLDER: Email или телефон для вопросов
    email: "PLACEHOLDER: email@example.com",
    phone: "PLACEHOLDER: +375 XX XXX-XX-XX",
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
export const getMapUrl = () => {
  const { coordinates } = weddingConfig.venue;
  
  if (weddingConfig.venue.coordinatesPlaceholder) {
    return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2350.1234567890123!2d27.5615!3d53.9045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTPCsDU0JzE2LjIiTiAyN8KwMzMnNDEuNCJF!5e0!3m2!1sru!2sby!4v1234567890123!5m2!1sru!2sby`;
  }

  // Google Maps Embed API (using coordinates directly)
  return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${coordinates.lat},${coordinates.lng}&zoom=14`;
};

/**
 * Helper для countdown
 * Target datetime for countdown
 */
export const getWeddingDateTime = (): Date => {
  const { date } = weddingConfig;
  // Используем полдень как placeholder, если время не указано
  const [hours, minutes] = date.ceremonyStartTimePlaceholder 
    ? [15, 0] 
    : date.ceremonyStartTime.split(':').map(Number);
  
  return new Date(date.year, date.month - 1, date.day, hours, minutes, 0);
};

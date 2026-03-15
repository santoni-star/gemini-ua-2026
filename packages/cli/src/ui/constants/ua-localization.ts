/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Повна українська локалізація Gemini CLI
 * Містить всі текстові елементи інтерфейсу
 */

export const UA_LOCALIZATION = {
  // ==================== ЗАГАЛЬНІ ====================
  COMMON: {
    LOADING: 'Завантаження…',
    ERROR: 'Помилка',
    SUCCESS: 'Успішно',
    CANCEL: 'Скасувати',
    CONFIRM: 'Підтвердити',
    YES: 'Так',
    NO: 'Ні',
    OK: 'Гаразд',
    CLOSE: 'Закрити',
    SAVE: 'Зберегти',
    DELETE: 'Видалити',
    EDIT: 'Редагувати',
    ADD: 'Додати',
    REMOVE: 'Видалити',
    BACK: 'Назад',
    NEXT: 'Далі',
    PREVIOUS: 'Назад',
    CONTINUE: 'Продовжити',
    SKIP: 'Пропустити',
    DONE: 'Готово',
    QUIT: 'Вийти',
    EXIT: 'Вихід',
    HELP: 'Довідка',
    ABOUT: 'Про програму',
    SETTINGS: 'Налаштування',
    COMMANDS: 'Команди',
    MENU: 'Меню',
    DIALOG: 'Діалог',
    WARNING: 'Увага',
    INFO: 'Інформація',
    QUESTION: 'Питання',
    TIP: 'Порада',
    NOTE: 'Примітка',
  },

  // ==================== ВІТАННЯ ТА ПРОЩАННЯ ====================
  GREETINGS: {
    WELCOME: 'Ласкаво просимо до Gemini CLI',
    WELCOME_UA: 'Ласкаво просимо до української версії Gemini CLI',
    GOODBYE: 'До побачення!',
    QUITTING: 'Вихід з програми…',
    SESSION_END: 'Сесію завершено',
  },

  // ==================== ВВЕДЕННЯ ====================
  INPUT: {
    PLACEHOLDER: '  Введіть ваше повідомлення або @шлях/до/файлу',
    PROMPT: 'Введіть текст:',
    SEARCH: 'Пошук…',
    TYPE_COMMAND: 'Введіть команду…',
    TYPE_MESSAGE: 'Введіть повідомлення…',
    TYPE_PATH: 'Введіть шлях…',
    TYPE_NAME: 'Введіть назву…',
    TYPE_VALUE: 'Введіть значення…',
  },

  // ==================== СТАТУСИ ====================
  STATUS: {
    THINKING: 'Думаю…',
    RESPONDING: 'Відповідаю…',
    PROCESSING: 'Обробляю…',
    WAITING: 'Очікую…',
    EXECUTING: 'Виконую…',
    COMPLETED: 'Виконано',
    FAILED: 'Не вдалося',
    CANCELLED: 'Скасовано',
    PENDING: 'Очікується',
    IN_PROGRESS: 'В процесі',
    READY: 'Готово',
    BUSY: 'Зайнято',
    IDLE: 'Очікування',
  },

  // ==================== ІНСТРУМЕНТИ ====================
  TOOLS: {
    SUCCESS: '✓',
    PENDING: 'o',
    EXECUTING: '⊷',
    CONFIRMING: '?',
    CANCELED: '-',
    ERROR: 'x',
    RUNNING: 'Виконується…',
    CONFIRM_EXECUTION: 'Підтвердити виконання',
    CONFIRM_TOOL: 'Підтвердити інструмент',
    TOOL_OUTPUT: 'Результат інструменту',
    TOOL_ERROR: 'Помилка інструменту',
  },

  // ==================== SHELL ====================
  SHELL: {
    COMMAND: 'Shell команда',
    RUNNING: 'Виконання команди…',
    COMPLETED: 'Команду виконано',
    ERROR: 'Помилка команди',
    OUTPUT: 'Вивід команди',
    INPUT: 'Введіть команду:',
    EXIT_CODE: 'Код виходу',
    BACKGROUND: 'Фоновий процес',
    FOREGROUND: 'Активний процес',
    TERMINATED: 'Процес завершено',
  },

  // ==================== ФАЙЛИ ====================
  FILES: {
    READING: 'Читання файлу…',
    WRITING: 'Запис файлу…',
    DELETED: 'Файл видалено',
    CREATED: 'Файл створено',
    MODIFIED: 'Файл змінено',
    NOT_FOUND: 'Файл не знайдено',
    PERMISSION_DENIED: 'Відмовлено в доступі',
    DIRECTORY: 'Директорія',
    FILE: 'Файл',
    SIZE: 'Розмір',
    MODIFIED_DATE: 'Дата зміни',
  },

  // ==================== ДІАЛОГИ ====================
  DIALOGS: {
    CONFIRM_TITLE: 'Підтвердження',
    ERROR_TITLE: 'Помилка',
    SUCCESS_TITLE: 'Успішно',
    WARNING_TITLE: 'Увага',
    INFO_TITLE: 'Інформація',
    QUESTION_TITLE: 'Питання',
    SETTINGS_TITLE: 'Налаштування',
    HELP_TITLE: 'Довідка',
    ABOUT_TITLE: 'Про програму',
    QUIT_TITLE: 'Вихід',
    QUIT_MESSAGE: 'Ви дійсно хочете вийти?',
    CONFIRM_ACTION: 'Ви дійсно хочете виконати цю дію?',
    UNSAVED_CHANGES: 'У вас є незбережені зміни',
    DISCARD_CHANGES: 'Скасувати зміни',
    SAVE_CHANGES: 'Зберегти зміни',
  },

  // ==================== КОМАНДИ ====================
  COMMANDS: {
    HELP: 'Довідка',
    ABOUT: 'Про програму',
    SETTINGS: 'Налаштування',
    QUIT: 'Вийти',
    EXIT: 'Вихід',
    CLEAR: 'Очистити',
    RESUME: 'Відновити',
    SAVE: 'Зберегти',
    DELETE: 'Видалити',
    LIST: 'Список',
    SHOW: 'Показати',
    HIDE: 'Сховати',
    ENABLE: 'Увімкнути',
    DISABLE: 'Вимкнути',
    INSTALL: 'Встановити',
    UNINSTALL: 'Видалити',
    UPDATE: 'Оновити',
    CONFIGURE: 'Налаштувати',
    AUTH: 'Автентифікація',
    MODEL: 'Модель',
    THEME: 'Тема',
    MEMORY: "Пам'ять",
    TOOLS: 'Інструменти',
    MCP: 'MCP сервери',
    EXTENSIONS: 'Розширення',
    SKILLS: 'Навички',
    HOOKS: 'Хуки',
    STATS: 'Статистика',
    DEBUG: 'Відлагодження',
    PRIVACY: 'Конфіденційність',
    BUG: 'Повідомити про помилку',
    DOCS: 'Документація',
  },

  // ==================== НАЛАШТУВАННЯ ====================
  SETTINGS: {
    TITLE: 'Налаштування',
    GENERAL: 'Загальні',
    APPEARANCE: 'Зовнішній вигляд',
    BEHAVIOR: 'Поведінка',
    PRIVACY: 'Конфіденційність',
    SECURITY: 'Безпека',
    ADVANCED: 'Розширені',
    THEME: 'Тема',
    LANGUAGE: 'Мова',
    FONT_SIZE: 'Розмір шрифту',
    COLOR_SCHEME: 'Кольорова схема',
    AUTO_UPDATE: 'Автооновлення',
    NOTIFICATIONS: 'Сповіщення',
    TELEMETRY: 'Телеметрія',
    SANDBOX: 'Пісочниця',
    AUTH_TYPE: 'Тип автентифікації',
    MODEL_NAME: 'Модель',
    EDITOR: 'Редактор',
    VIM_MODE: 'Режим Vim',
    SCREEN_READER: 'Екранний читач',
    DEBUG_MODE: 'Режим відлагодження',
  },

  // ==================== ПОМИЛКИ ====================
  ERRORS: {
    NETWORK: 'Мережева помилка',
    AUTH: 'Помилка автентифікації',
    PERMISSION: 'Помилка доступу',
    TIMEOUT: 'Час очікування минув',
    QUOTA: 'Перевищено квоту',
    INVALID_INPUT: 'Невірний ввід',
    NOT_FOUND: 'Не знайдено',
    ALREADY_EXISTS: 'Вже існує',
    INTERNAL: 'Внутрішня помилка',
    UNKNOWN: 'Невідома помилка',
    RATE_LIMIT: 'Перевищено ліміт запитів',
    SERVICE_UNAVAILABLE: 'Сервіс недоступний',
    INVALID_CONFIG: 'Невірна конфігурація',
    MISSING_DEPENDENCY: 'Відсутня залежність',
    FILE_NOT_FOUND: 'Файл не знайдено',
    DIRECTORY_NOT_FOUND: 'Директорія не знайдена',
    PERMISSION_DENIED: 'Відмовлено в доступі',
    INSUFFICIENT_PERMISSIONS: 'Недостатньо прав',
  },

  // ==================== ПОВІДОМЛЕННЯ ====================
  MESSAGES: {
    WELCOME: 'Ласкаво просимо до Gemini CLI',
    WELCOME_UA: 'Українська версія активована',
    GOODBYE: 'До побачення!',
    SAVED: 'Збережено',
    DELETED: 'Видалено',
    UPDATED: 'Оновлено',
    INSTALLED: 'Встановлено',
    UNINSTALLED: 'Видалено',
    ENABLED: 'Увімкнено',
    DISABLED: 'Вимкнено',
    COPIED: 'Скопійовано',
    DOWNLOADED: 'Завантажено',
    UPLOADED: 'Вивантажено',
    COMPLETED: 'Виконано',
    FAILED: 'Не вдалося',
    CANCELLED: 'Скасовано',
    SKIPPED: 'Пропущено',
    RETRYING: 'Повторна спроба…',
    PLEASE_WAIT: 'Зачекайте, будь ласка…',
    PROCESSING: 'Обробка…',
    LOADING: 'Завантаження…',
    SAVING: 'Збереження…',
    DELETING: 'Видалення…',
    INSTALLING: 'Встановлення…',
    UNINSTALLING: 'Видалення…',
    UPDATING: 'Оновлення…',
    DOWNLOADING: 'Завантаження…',
    UPLOADING: 'Вивантаження…',
    CONNECTING: 'Підключення…',
    DISCONNECTING: 'Відключення…',
  },

  // ==================== ФУТЕР ====================
  FOOTER: {
    WORKSPACE: 'робоча папка',
    BRANCH: 'гілка',
    SANDBOX: 'пісочниця',
    MODEL: 'модель',
    CONTEXT: 'контекст',
    QUOTA: 'квота',
    MEMORY: "пам'ять",
    SESSION: 'сесія',
    DIFF: 'різниця',
    TOKENS: 'токени',
    UNTRUSTED: 'недовірена',
    NO_SANDBOX: 'без пісочниці',
  },

  // ==================== ПІДКАЗКИ ====================
  TIPS: {
    TIP: 'Порада',
    HINT: 'Підказка',
    SHORTCUT: 'Комбінація клавіш',
    PRESS_TAB: 'натисніть Tab двічі для деталей',
    PRESS_QUESTION: 'натисніть ? для комбінацій клавіш',
    PRESS_HELP: 'натисніть /help для довідки',
    USE_AT: 'використовуйте @ для додавання файлів',
    USE_SLASH: 'використовуйте / для команд',
    USE_EXCLAMATION: 'використовуйте ! для shell команд',
  },

  // ==================== СПЕЦИФІЧНІ ЕЛЕМЕНТИ ====================
  UI: {
    LOADING_PHRASE: 'Завантажую відповідь…',
    THINKING_PHRASE: 'Думаю…',
    RESPONDING_PHRASE: 'Відповідаю…',
    PRESS_TAB_TWICE: 'натисніть tab двічі для деталей',
    QUESTION_FOR_SHORTCUTS: '? для комбінацій',
    TYPE_MESSAGE_OR_PATH: 'Введіть ваше повідомлення або @шлях/до/файлу',
    USER_PREFIX: 'Користувач: ',
    MODEL_PREFIX: 'Модель: ',
    NOTE_LABEL: 'Примітка: ',
    TIP_LABEL: 'Порада:  ',
  },

  // ==================== МЕНЮ ====================
  MENU: {
    FILE: 'Файл',
    EDIT: 'Редагувати',
    VIEW: 'Вигляд',
    TOOLS: 'Інструменти',
    HELP: 'Довідка',
    NEW: 'Новий',
    OPEN: 'Відкрити',
    CLOSE: 'Закрити',
    SAVE: 'Зберегти',
    SAVE_AS: 'Зберегти як…',
    PRINT: 'Друк',
    UNDO: 'Скасувати',
    REDO: 'Повернути',
    CUT: 'Вирізати',
    COPY: 'Копіювати',
    PASTE: 'Вставити',
    SELECT_ALL: 'Виділити все',
    FIND: 'Знайти',
    REPLACE: 'Замінити',
    ZOOM_IN: 'Збільшити',
    ZOOM_OUT: 'Зменшити',
    RESET_ZOOM: 'Скинути масштаб',
    FULLSCREEN: 'Повноекранний режим',
    PREFERENCES: 'Налаштування',
    QUIT_APP: 'Вийти з програми',
  },

  // ==================== ДОСТУПНІСТЬ ====================
  ACCESSIBILITY: {
    SCREEN_READER_MODE: 'Режим екранного читача',
    HIGH_CONTRAST: 'Високий контраст',
    LARGE_TEXT: 'Великий текст',
    REDUCED_MOTION: 'Зменшений рух',
    FOCUS_INDICATOR: 'Індикатор фокусу',
    KEYBOARD_NAVIGATION: 'Клавіатурна навігація',
  },

  // ==================== ТЕЛЕМЕТРІЯ ====================
  TELEMETRY: {
    ENABLED: 'Телеметрія увімкнена',
    DISABLED: 'Телеметрія вимкнена',
    COLLECTING: 'Збір даних…',
    SENDING: 'Надсилання даних…',
    SENT: 'Дані надіслано',
    FAILED: 'Не вдалося надіслати',
  },

  // ==================== АВТЕНТИФІКАЦІЯ ====================
  AUTH: {
    LOGIN: 'Увійти',
    LOGOUT: 'Вийти',
    SIGN_IN: 'Увійти',
    SIGN_OUT: 'Вийти',
    SIGN_UP: 'Зареєструватися',
    LOGGED_IN: 'Увійшли',
    LOGGED_OUT: 'Вийшли',
    AUTHENTICATING: 'Автентифікація…',
    AUTH_REQUIRED: 'Потрібна автентифікація',
    AUTH_SUCCESS: 'Автентифікація успішна',
    AUTH_FAILED: 'Помилка автентифікації',
    TOKEN_EXPIRED: 'Термін дії токена минув',
    REFRESH_TOKEN: 'Оновити токен',
  },

  // ==================== МОДЕЛІ ====================
  MODELS: {
    SELECT_MODEL: 'Обрати модель',
    CURRENT_MODEL: 'Поточна модель',
    MODEL_INFO: 'Інформація про модель',
    MODEL_STATS: 'Статистика моделі',
    TOKEN_LIMIT: 'Ліміт токенів',
    CONTEXT_WINDOW: 'Контекстне вікно',
    MAX_TOKENS: 'Максимум токенів',
    TEMPERATURE: 'Температура',
    TOP_P: 'Top P',
    TOP_K: 'Top K',
  },

  // ==================== РОЗШИРЕННЯ ====================
  EXTENSIONS: {
    INSTALLED: 'Встановлені',
    AVAILABLE: 'Доступні',
    UPDATES: 'Оновлення',
    INSTALL: 'Встановити',
    UNINSTALL: 'Видалити',
    ENABLE: 'Увімкнути',
    DISABLE: 'Вимкнути',
    CONFIGURE: 'Налаштувати',
    RELOAD: 'Перезавантажити',
    AUTHOR: 'Автор',
    VERSION: 'Версія',
    DESCRIPTION: 'Опис',
    HOMEPAGE: 'Домашня сторінка',
    REPOSITORY: 'Репозиторій',
    LICENSE: 'Ліцензія',
  },

  // ==================== MCP ====================
  MCP: {
    SERVERS: 'Сервери',
    TOOLS: 'Інструменти',
    PROMPTS: 'Підказки',
    RESOURCES: 'Ресурси',
    CONNECTED: 'Підключено',
    DISCONNECTED: 'Відключено',
    CONNECTING: 'Підключення…',
    AUTHENTICATING: 'Автентифікація…',
    READY: 'Готово',
    ERROR: 'Помилка',
    CONFIGURE: 'Налаштувати',
    ADD_SERVER: 'Додати сервер',
    REMOVE_SERVER: 'Видалити сервер',
  },

  // ==================== ХУКИ ====================
  HOOKS: {
    AVAILABLE: 'Доступні хуки',
    ACTIVE: 'Активні',
    INACTIVE: 'Неактивні',
    ENABLE: 'Увімкнути',
    DISABLE: 'Вимкнути',
    CONFIGURE: 'Налаштувати',
    TRIGGER: 'Тригер',
    ACTION: 'Дія',
    CONDITION: 'Умова',
  },

  // ==================== НАВИЧКИ ====================
  SKILLS: {
    AVAILABLE: 'Доступні навички',
    INSTALLED: 'Встановлені',
    ENABLE: 'Увімкнути',
    DISABLE: 'Вимкнути',
    CONFIGURE: 'Налаштувати',
    TRAIN: 'Навчити',
    PRACTICE: 'Практикувати',
  },

  // ==================== СЕСІЇ ====================
  SESSIONS: {
    ACTIVE: 'Активні сесії',
    SAVED: 'Збережені сесії',
    NEW: 'Нова сесія',
    RESUME: 'Відновити сесію',
    SAVE: 'Зберегти сесію',
    DELETE: 'Видалити сесію',
    EXPORT: 'Експортувати',
    IMPORT: 'Імпортувати',
    CLEAR_HISTORY: 'Очистити історію',
  },

  // ==================== ІСТОРІЯ ====================
  HISTORY: {
    TITLE: 'Історія',
    CLEAR: 'Очистити історію',
    EXPORT: 'Експортувати історію',
    SEARCH: 'Пошук в історії',
    RECENT: 'Недавні',
    OLDER: 'Старіші',
    TODAY: 'Сьогодні',
    YESTERDAY: 'Вчора',
    LAST_WEEK: 'Минулого тижня',
    LAST_MONTH: 'Минулого місяця',
  },

  // ==================== ПОВІДОМЛЕННЯ ПРО ПОМИЛКИ ====================
  ERROR_MESSAGES: {
    COMMAND_NOT_FOUND: 'Команду не знайдено',
    INVALID_COMMAND: 'Невірна команда',
    FILE_NOT_FOUND: 'Файл не знайдено',
    DIRECTORY_NOT_FOUND: 'Директорія не знайдена',
    PERMISSION_DENIED: 'Відмовлено в доступі',
    NETWORK_ERROR: 'Мережева помилка',
    TIMEOUT_ERROR: 'Час очікування минув',
    AUTH_ERROR: 'Помилка автентифікації',
    QUOTA_EXCEEDED: 'Перевищено квоту',
    RATE_LIMIT_EXCEEDED: 'Перевищено ліміт запитів',
    INVALID_CONFIG: 'Невірна конфігурація',
    MISSING_DEPENDENCY: 'Відсутня залежність',
    INTERNAL_ERROR: 'Внутрішня помилка',
    UNKNOWN_ERROR: 'Невідома помилка',
  },
} as const;

// Експорт окремих частин для зручності
export type LocalizationKey = keyof typeof UA_LOCALIZATION;
export type LocalizationSubKey<K extends LocalizationKey> =
  keyof (typeof UA_LOCALIZATION)[K];

/**
 * Отримати переклад за ключем
 */
export function t<K extends LocalizationKey>(
  key: K,
  subKey?: LocalizationSubKey<K>,
): string {
  if (subKey) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    return UA_LOCALIZATION[key][subKey as string] as string;
  }
  // Якщо subKey не вказано, повертаємо перше значення або назву секції
  const section = UA_LOCALIZATION[key];
  if (typeof section === 'object') {
    const firstKey = Object.keys(section)[0];
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    return section[firstKey] as string;
  }
   
  return section as string;
}

/**
 * Отримати весь переклад для секції
 */
export function getSection<K extends LocalizationKey>(
  key: K,
): (typeof UA_LOCALIZATION)[K] {
  return UA_LOCALIZATION[key];
}

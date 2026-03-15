/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Ukrainian translations for Gemini CLI UI

export const UKRAINIAN_TRANSLATIONS = {
  // Input prompt
  INPUT_PLACEHOLDER: '  Введіть ваше повідомлення або @шлях/до/файлу',

  // Screen reader labels
  SCREEN_READER_USER_PREFIX: 'Користувач: ',
  SCREEN_READER_MODEL_PREFIX: 'Модель: ',
  SCREEN_READER_LOADING: 'завантаження',
  SCREEN_READER_RESPONDING: 'відповідає',

  // Loading phrases (Ukrainian versions)
  LOADING_PHRASES: [
    'Завантажую відповідь…',
    'Готую найкращу відповідь…',
    'Консультуюся з цифровими духами…',
    'Розплутую нейронні мережі…',
    'Компілюю блискучу відповідь…',
    'Збираю думки до купи…',
    'Перетворюю каву на код…',
    'Налаштовую алгоритми…',
    'Шукаю найточнішу відповідь…',
    'Готую інформацію…',
    'Обробляю запит…',
    'Аналізую дані…',
    'Формую відповідь…',
    'Завантажую наступну велику ідею…',
    'Майже готово…',
    'Працюю над вашим запитом…',
    'Шукаю рішення…',
    'Вирішую задачу…',
    'Опрацьовую інформацію…',
    'Хвилинку, я майже закінчив…',
  ],

  // Status messages
  STATUS_THINKING: 'Думаю…',
  STATUS_RESPONDING: 'Відповідаю…',
  STATUS_PROCESSING: 'Обробляю…',
  STATUS_WAITING: 'Очікую…',

  // Tool status
  TOOL_SUCCESS: '✓',
  TOOL_PENDING: 'o',
  TOOL_EXECUTING: '⊷',
  TOOL_CONFIRMING: '?',
  TOOL_CANCELED: '-',
  TOOL_ERROR: 'x',

  // Common messages
  WELCOME: 'Ласкаво просимо до Gemini CLI',
  GOODBYE: 'До побачення!',
  QUITTING: 'Вихід…',
  LOADING: 'Завантаження…',
  ERROR: 'Помилка',
  SUCCESS: 'Успішно',
  CANCELLED: 'Скасовано',
  CONFIRM: 'Підтвердити',
  CANCEL: 'Скасувати',

  // Approval modes
  APPROVAL_MODE_YOLO: 'Автоматичний режим',
  APPROVAL_MODE_PLAN: 'Режим плану',
  APPROVAL_MODE_AUTO_EDIT: 'Авто-редагування',
  APPROVAL_MODE_DEFAULT: 'Стандартний',

  // Shell messages
  SHELL_EXECUTING: 'Виконання команди…',
  SHELL_COMPLETED: 'Команду виконано',
  SHELL_ERROR: 'Помилка команди',
  SHELL_RUNNING: 'Виконується…',

  // Context messages
  CONTEXT_HIGH_USAGE: 'Високе використання контексту',
  CONTEXT_COMPRESSION_AVAILABLE: 'Доступне стиснення контексту',

  // Dialog messages
  DIALOG_CONFIRM_TITLE: 'Підтвердження',
  DIALOG_ERROR_TITLE: 'Помилка',
  DIALOG_SUCCESS_TITLE: 'Успішно',
  DIALOG_WARNING_TITLE: 'Увага',

  // Help text
  HELP_TITLE: 'Довідка',
  HELP_SHORTCUTS: 'Гарячі клавіші',
  HELP_COMMANDS: 'Команди',

  // Settings
  SETTINGS_TITLE: 'Налаштування',
  SETTINGS_SAVED: 'Налаштування збережено',
  SETTINGS_RESET: 'Налаштування скинуто',

  // Session messages
  SESSION_STARTED: 'Сесію розпочато',
  SESSION_RESUMED: 'Сесію відновлено',
  SESSION_SAVED: 'Сесію збережено',
  SESSION_ENDED: 'Сесію завершено',

  // File operations
  FILE_READING: 'Читання файлу…',
  FILE_WRITING: 'Запис файлу…',
  FILE_DELETED: 'Файл видалено',
  FILE_CREATED: 'Файл створено',

  // Redirection warnings
  REDIRECTION_WARNING_NOTE: 'Примітка: ',
  REDIRECTION_WARNING_NOTE_TEXT:
    'Команда містить перенаправлення, яке може бути небажаним.',
  REDIRECTION_WARNING_TIP: 'Порада:  ',

  // Tips
  TIP_PREFIX: 'Порада: ',

  // Time formats
  TIME_SECONDS: (seconds: number) => `${seconds} с`,
  TIME_MINUTES: (minutes: number) => `${minutes} хв`,

  // Error messages
  ERROR_NETWORK: 'Мережева помилка',
  ERROR_AUTH: 'Помилка автентифікації',
  ERROR_PERMISSION: 'Помилка доступу',
  ERROR_TIMEOUT: 'Час очікування минув',
  ERROR_QUOTA: 'Перевищено квоту',

  // Queue messages
  QUEUE_PROCESSING: 'Обробка черги…',
  QUEUE_PAUSED: 'Чергу призупинено',
  QUEUE_ERROR: 'Помилка черги',
} as const;

// Helper function to get Ukrainian placeholder
export const getUkrainianPlaceholder = (): string => UKRAINIAN_TRANSLATIONS.INPUT_PLACEHOLDER;

// Helper function to get Ukrainian loading phrases
export const getUkrainianLoadingPhrases = (): readonly string[] => UKRAINIAN_TRANSLATIONS.LOADING_PHRASES;

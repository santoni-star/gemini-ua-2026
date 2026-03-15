/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

export const SCREEN_READER_USER_PREFIX = 'Користувач: ';

export const SCREEN_READER_MODEL_PREFIX = 'Модель: ';

export const SCREEN_READER_LOADING = 'завантаження';

export const SCREEN_READER_RESPONDING = 'відповідає';

export const REDIRECTION_WARNING_NOTE_LABEL = 'Примітка: ';
export const REDIRECTION_WARNING_NOTE_TEXT =
  'Команда містить перенаправлення, яке може бути небажаним.';
export const REDIRECTION_WARNING_TIP_LABEL = 'Порада:  '; // Padded to align with "Note: "
export const getRedirectionWarningTipText = (shiftTabHint: string) =>
  `Увімкнути авто-редагування (${shiftTabHint}) для дозволу перенаправлень у майбутньому.`;

/**
 * @license
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { MergedSettings } from './settings.js';

export const ALL_ITEMS = [
  {
    id: 'workspace',
    header: 'робоча папка (/directory)',
    description: 'Поточна робоча директорія',
  },
  {
    id: 'git-branch',
    header: 'гілка',
    description: 'Поточна git гілка (не показується, якщо недоступна)',
  },
  {
    id: 'sandbox',
    header: 'пісочниця',
    description: 'Тип пісочниці та індикатор довіри',
  },
  {
    id: 'model-name',
    header: '/model',
    description: 'Поточна модель',
  },
  {
    id: 'context-used',
    header: 'контекст',
    description: 'Відсоток використаного контексту',
  },
  {
    id: 'quota',
    header: '/stats',
    description: 'Залишок денного ліміту (не показується, якщо недоступний)',
  },
  {
    id: 'memory-usage',
    header: "пам'ять",
    description: "Використання пам'яті програмою",
  },
  {
    id: 'session-id',
    header: 'сесія',
    description: 'Унікальний ідентифікатор поточної сесії',
  },
  {
    id: 'code-changes',
    header: 'різниця',
    description: 'Рядки додано/видалено в сесії (не показується, якщо нуль)',
  },
  {
    id: 'token-count',
    header: 'токени',
    description:
      'Всього токенів використано в сесії (не показується, якщо нуль)',
  },
] as const;

export type FooterItemId = (typeof ALL_ITEMS)[number]['id'];

export const DEFAULT_ORDER = [
  'workspace',
  'git-branch',
  'sandbox',
  'model-name',
  'context-used',
  'quota',
  'memory-usage',
  'session-id',
  'code-changes',
  'token-count',
];

export function deriveItemsFromLegacySettings(
  settings: MergedSettings,
): string[] {
  const defaults = [
    'workspace',
    'git-branch',
    'sandbox',
    'model-name',
    'quota',
  ];
  const items = [...defaults];

  const remove = (arr: string[], id: string) => {
    const idx = arr.indexOf(id);
    if (idx !== -1) arr.splice(idx, 1);
  };

  if (settings.ui.footer.hideCWD) remove(items, 'workspace');
  if (settings.ui.footer.hideSandboxStatus) remove(items, 'sandbox');
  if (settings.ui.footer.hideModelInfo) {
    remove(items, 'model-name');
    remove(items, 'context-used');
    remove(items, 'quota');
  }
  if (
    !settings.ui.footer.hideContextPercentage &&
    !items.includes('context-used')
  ) {
    const modelIdx = items.indexOf('model-name');
    if (modelIdx !== -1) items.splice(modelIdx + 1, 0, 'context-used');
    else items.push('context-used');
  }
  if (settings.ui.showMemoryUsage) items.push('memory-usage');

  return items;
}

const VALID_IDS: Set<string> = new Set(ALL_ITEMS.map((i) => i.id));

/**
 * Resolves the ordered list and selected set of footer items from settings.
 * Used by FooterConfigDialog to initialize and reset state.
 */
export function resolveFooterState(settings: MergedSettings): {
  orderedIds: string[];
  selectedIds: Set<string>;
} {
  const source = (
    settings.ui?.footer?.items ?? deriveItemsFromLegacySettings(settings)
  ).filter((id: string) => VALID_IDS.has(id));
  const others = DEFAULT_ORDER.filter((id) => !source.includes(id));
  return {
    orderedIds: [...source, ...others],
    selectedIds: new Set(source),
  };
}

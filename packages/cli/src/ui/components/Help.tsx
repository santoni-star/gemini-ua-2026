/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type React from 'react';
import { Box, Text } from 'ink';
import { theme } from '../semantic-colors.js';
import { type SlashCommand, CommandKind } from '../commands/types.js';
import { KEYBOARD_SHORTCUTS_URL } from '../constants.js';
import { sanitizeForDisplay } from '../utils/textUtils.js';
import { formatCommand } from '../key/keybindingUtils.js';
import { Command } from '../key/keyBindings.js';

interface Help {
  commands: readonly SlashCommand[];
}

export const Help: React.FC<Help> = ({ commands }) => (
  <Box
    flexDirection="column"
    marginBottom={1}
    borderColor={theme.border.default}
    borderStyle="round"
    padding={1}
  >
    {/* Basics */}
    <Text bold color={theme.text.primary}>
      Основи:
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        Додати контекст
      </Text>
      : Використовуйте{' '}
      <Text bold color={theme.text.accent}>
        @
      </Text>{' '}
      для вказівки файлів (наприклад,{' '}
      <Text bold color={theme.text.accent}>
        @src/myFile.ts
      </Text>
      ) для вибору конкретних файлів або папок.
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        Shell режим
      </Text>
      : Виконання shell команд через{' '}
      <Text bold color={theme.text.accent}>
        !
      </Text>{' '}
      (наприклад,{' '}
      <Text bold color={theme.text.accent}>
        !npm run start
      </Text>
      ) або природною мовою (наприклад,{' '}
      <Text bold color={theme.text.accent}>
        запустити сервер
      </Text>
      ).
    </Text>

    <Box height={1} />

    {/* Commands */}
    <Text bold color={theme.text.primary}>
      Команди:
    </Text>
    {commands
      .filter((command) => command.description && !command.hidden)
      .map((command: SlashCommand) => (
        <Box key={command.name} flexDirection="column">
          <Text color={theme.text.primary}>
            <Text bold color={theme.text.accent}>
              {' '}
              /{command.name}
            </Text>
            {command.kind === CommandKind.MCP_PROMPT && (
              <Text color={theme.text.secondary}> [MCP]</Text>
            )}
            {command.description &&
              ' - ' + sanitizeForDisplay(command.description, 100)}
          </Text>
          {command.subCommands &&
            command.subCommands
              .filter((subCommand) => !subCommand.hidden)
              .map((subCommand) => (
                <Text key={subCommand.name} color={theme.text.primary}>
                  <Text bold color={theme.text.accent}>
                    {'   '}
                    {subCommand.name}
                  </Text>
                  {subCommand.description &&
                    ' - ' + sanitizeForDisplay(subCommand.description, 100)}
                </Text>
              ))}
        </Box>
      ))}
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {' '}
        !{' '}
      </Text>
      - shell команда
    </Text>
    <Text color={theme.text.primary}>
      <Text color={theme.text.secondary}>[MCP]</Text> - команда Model Context
      Protocol (від зовнішніх серверів)
    </Text>

    <Box height={1} />

    {/* Shortcuts */}
    <Text bold color={theme.text.primary}>
      Комбінації клавіш:
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.MOVE_WORD_LEFT)}/
        {formatCommand(Command.MOVE_WORD_RIGHT)}
      </Text>{' '}
      - Переміщення між словами у вводі
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.QUIT)}
      </Text>{' '}
      - Вийти з програми
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.NEWLINE)}
      </Text>{' '}
      - Новий рядок
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.CLEAR_SCREEN)}
      </Text>{' '}
      - Очистити екран
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.TOGGLE_COPY_MODE)}
      </Text>{' '}
      - Увійти в режим виділення для копіювання
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.OPEN_EXTERNAL_EDITOR)}
      </Text>{' '}
      - Відкрити ввід у зовнішньому редакторі
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.TOGGLE_YOLO)}
      </Text>{' '}
      - Перемкнути режим YOLO
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.SUBMIT)}
      </Text>{' '}
      - Надіслати повідомлення
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.ESCAPE)}
      </Text>{' '}
      - Скасувати операцію / Очистити ввід (подвійне натискання)
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.PAGE_UP)}/{formatCommand(Command.PAGE_DOWN)}
      </Text>{' '}
      - Прокрутка сторінки вгору/вниз
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.CYCLE_APPROVAL_MODE)}
      </Text>{' '}
      - Перемкнути режим авто-схвалення
    </Text>
    <Text color={theme.text.primary}>
      <Text bold color={theme.text.accent}>
        {formatCommand(Command.HISTORY_UP)}/
        {formatCommand(Command.HISTORY_DOWN)}
      </Text>{' '}
      - Перегляд історії запитів
    </Text>
    <Box height={1} />
    <Text color={theme.text.primary}>
      Повний список комбінацій дивіться:{' '}
      <Text bold color={theme.text.accent}>
        {KEYBOARD_SHORTCUTS_URL}
      </Text>
    </Text>
  </Box>
);

# Ukrainian Localization for Gemini CLI

## Summary

This document lists all the files that have been modified to add Ukrainian
localization to the Gemini CLI interface.

## Modified Files

### 1. Core UI Text Constants

**File:** `packages/cli/src/ui/textConstants.ts`

- Screen reader prefixes: "Користувач: ", "Модель: "
- Loading/Responding status: "завантаження", "відповідає"
- Redirection warnings: "Примітка: ", "Порада: "

### 2. Input Prompt

**File:** `packages/cli/src/ui/components/InputPrompt.tsx`

- Placeholder text: "Введіть ваше повідомлення або @шлях/до/файлу"

### 3. Loading Phrases (72 witty phrases)

**File:** `packages/cli/src/ui/constants/wittyPhrases.ts`

- All loading screen phrases translated to Ukrainian
- Examples: "Завантажую відповідь…", "Не панікуйте…", "Завантаження… Зробіть
  оберт!"

### 4. Tips and Help Text (130+ tips)

**File:** `packages/cli/src/ui/constants/tips.ts`

- Settings tips (75+ items)
- Keyboard shortcuts tips (30+ items)
- Command tips (25+ items)

### 5. Footer Items

**File:** `packages/cli/src/config/footerItems.ts`

- workspace → робоча папка
- branch → гілка
- sandbox → пісочниця
- context → контекст
- memory → пам'ять
- session → сесія
- diff → різниця
- tokens → токени

### 6. Footer Component

**File:** `packages/cli/src/ui/components/Footer.tsx`

- "no sandbox" → "без пісочниці"
- "untrusted" → "недовірена"

### 7. Shortcuts Hint

**File:** `packages/cli/src/ui/components/ShortcutsHint.tsx`

- "press tab twice for more" → "натисніть tab двічі для деталей"
- "? for shortcuts" → "? для комбінацій"

### 8. Constants

**File:** `packages/cli/src/ui/constants.ts`

- SHELL_COMMAND_NAME: "Shell команда"

### 9. Reference File Created

**File:** `packages/cli/src/ui/constants/ukrainian.ts`

- Contains all Ukrainian translations for reference
- Helper functions for accessing translations

## How to Build and Run

```bash
cd /home/f/gemini-cli
npm install
npm run build
npm start
```

## Coverage

The Ukrainian localization covers:

- ✅ Input prompt placeholder
- ✅ Loading screen phrases (72 items)
- ✅ Tips and help text (130+ items)
- ✅ Footer labels and status messages
- ✅ Screen reader labels
- ✅ Warning and tip prefixes
- ✅ Shell and sandbox status indicators

## Notes

- Technical terms like "Shell", "CLI", "MCP", "Git" are kept in English
- Keyboard shortcuts remain unchanged (Ctrl+C, Ctrl+L, etc.)
- CLI commands remain in English (/about, /auth, /bug, etc.)
- Code and configuration syntax unchanged

## Testing

To test the localization:

1. Build the project: `npm run build`
2. Run the CLI: `npm start`
3. Verify Ukrainian text appears in:
   - Input prompt placeholder
   - Loading phrases
   - Tips display
   - Footer labels
   - Status messages

## Future Improvements

Potential areas for additional localization:

- Error messages
- Tool status messages
- Dialog texts
- Help documentation
- README files

## License

Apache 2.0 (same as the main project)
